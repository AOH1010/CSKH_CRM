import { CoreApiClient } from 'twenty-client-sdk/core';
import type { RoutePayload } from 'twenty-sdk/define';
import { Response } from 'twenty-sdk/logic-function';

import {
  JegaActiveStatus,
  JegaCareStatus,
  JegaGateStatus,
  JegaLifecycleStage,
  JegaSupportStatus,
  JegaTaskSourceObject,
  JegaTaskType,
} from 'src/constants/options';
import {
  careStatusFromSignals,
  extractRecords,
  isLowRating,
  mapGateCardRecord,
  mapSupportRequestRecord,
  mapUsageSnapshotRecord,
  renewalRiskFromActive,
  type GateCardInput,
  type SheetRecord,
  type SupportRequestInput,
  type UsageSnapshotInput,
} from 'src/utils/sync-payload';
import { buildGateCompanySummary, type GateSummaryRecord } from 'src/utils/gate-summary';

type Connection<TNode> = {
  edges: Array<{ node: TNode }>;
};

type SyncRowResult = {
  externalId?: string;
  action?: 'created' | 'updated';
  twentyRecordId?: string;
  error?: string;
};

type SyncKind = 'support-request' | 'usage-snapshot' | 'gate-card';

class HttpError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

export const handleSupportRequestsBatchUpsert = async (
  event: RoutePayload,
): Promise<Response> =>
  handleBatch(event, 'support-request', async (client, record) => {
    const input = mapSupportRequestRecord(record);
    const companyId = await findOrCreateCompany(client, input);
    const { action, id } = await upsertJegaSupportRequest(
      client,
      input,
      companyId,
    );

    await recomputeCompanySupportSummary(client, companyId);

    if (input.needsFollowUp || isLowRating(input.starRating)) {
      await upsertSourceTask(client, {
        companyId,
        sourceObject: JegaTaskSourceObject.SupportRequest,
        sourceExternalId: input.requestId,
        taskType: isLowRating(input.starRating)
          ? JegaTaskType.LowRating
          : JegaTaskType.FollowUp,
        title: `[CSKH] Follow-up yêu cầu ${input.requestId}`,
        body:
          `Yêu cầu hỗ trợ cần follow-up.\n\n` +
          `Nội dung: ${input.content ?? '(trống)'}\n` +
          `Phản hồi: ${input.responseContent ?? '(chưa có)'}\n` +
          `Rating: ${input.starRating ?? '(chưa có)'}`,
        dueAt: input.followUpDeadline,
      });
    }

    return { action, id, externalId: input.requestId };
  });

export const handleUsageSnapshotsBatchUpsert = async (
  event: RoutePayload,
): Promise<Response> =>
  handleBatch(event, 'usage-snapshot', async (client, record) => {
    const input = mapUsageSnapshotRecord(record);
    const companyId = await findOrCreateCompany(client, input);
    const { action, id } = await upsertJegaUsageSnapshot(
      client,
      input,
      companyId,
    );

    const renewalRisk = renewalRiskFromActive(
      input.activeStatus,
      input.activeScore,
    );

    await updateCompany(client, companyId, {
      jegaActiveStatus: input.activeStatus,
      jegaHealthScore: input.activeScore,
      jegaRenewalRisk: renewalRisk,
      jegaCareStatus: careStatusFromSignals({
        activeStatus: input.activeStatus,
      }),
      ...(input.activeStatus === JegaActiveStatus.Active
        ? {}
        : {
            jegaNextAction: 'Liên hệ hướng dẫn và push khách sử dụng lại',
            jegaNextActionDeadline: input.measuredAt,
          }),
    });

    if (
      input.activeStatus === JegaActiveStatus.Decreasing ||
      input.activeStatus === JegaActiveStatus.Inactive
    ) {
      await upsertSourceTask(client, {
        companyId,
        sourceObject: JegaTaskSourceObject.UsageSnapshot,
        sourceExternalId: input.snapshotId,
        taskType: JegaTaskType.Active,
        title: `[Active] Khách ${input.customerExternalId} ${input.activeStatus}`,
        body:
          `Active status: ${input.activeStatus}\n` +
          `Điểm active: ${input.activeScore}\n` +
          `Kỳ dữ liệu: ${input.period ?? '(chưa có)'}\n` +
          `Tóm tắt: ${input.rawSummary ?? '(trống)'}`,
        dueAt: input.measuredAt,
      });
    }

    return { action, id, externalId: input.snapshotId };
  });

export const handleGateCardsBatchUpsert = async (
  event: RoutePayload,
): Promise<Response> =>
  handleBatch(event, 'gate-card', async (client, record) => {
    const input = mapGateCardRecord(record);
    const companyId = await findOrCreateCompany(client, input);
    const { action, id } = await upsertJegaGateCard(client, input, companyId);

    await recomputeCompanyGateSummary(client, companyId);

    if (isBlockingGateStatus(input.status)) {
      await upsertSourceTask(client, {
        companyId,
        sourceObject: JegaTaskSourceObject.GateCard,
        sourceExternalId: input.externalId,
        taskType: JegaTaskType.Gate,
        title: `[Gate] ${input.customerExternalId} - ${input.name}`,
        body:
          `Gate cần xử lý: ${input.name}\n` +
          `Trạng thái: ${input.status}\n` +
          `Lý do: ${input.failureReason ?? '(chưa có)'}\n` +
          `Hành động tiếp theo: ${input.nextAction ?? '(chưa có)'}`,
        dueAt: input.nextActionDeadline ?? input.deadline,
      });
    }

    return { action, id, externalId: input.externalId };
  });

const handleBatch = async (
  event: RoutePayload,
  kind: SyncKind,
  processor: (
    client: CoreApiClient,
    record: SheetRecord,
  ) => Promise<{ action: 'created' | 'updated'; id: string; externalId: string }>,
): Promise<Response> => {
  try {
    assertAuthorized(event);

    const records = extractRecords(event.body);

    if (records.length === 0) {
      throw new HttpError(400, 'Payload must include records, rows, data, or an array.');
    }

    const client = new CoreApiClient();
    const results: SyncRowResult[] = [];

    for (const record of records) {
      try {
        const result = await processor(client, record);

        results.push({
          externalId: result.externalId,
          action: result.action,
          twentyRecordId: result.id,
        });
      } catch (error) {
        results.push({
          error: toErrorMessage(error),
        });
      }
    }

    const failed = results.filter((result) => result.error !== undefined).length;

    return jsonResponse({
      kind,
      processed: records.length,
      created: results.filter((result) => result.action === 'created').length,
      updated: results.filter((result) => result.action === 'updated').length,
      failed,
      results,
    });
  } catch (error) {
    const status = error instanceof HttpError ? error.status : 500;

    return jsonResponse({ error: toErrorMessage(error), kind }, status);
  }
};

const assertAuthorized = (event: RoutePayload): void => {
  const expectedToken = process.env.JEGA_SYNC_TOKEN;

  if (!expectedToken) {
    throw new HttpError(500, 'JEGA_SYNC_TOKEN is not configured.');
  }

  const authorization = getHeader(event.headers, 'authorization');

  if (authorization !== `Bearer ${expectedToken}`) {
    throw new HttpError(401, 'Unauthorized.');
  }
};

const upsertJegaSupportRequest = async (
  client: CoreApiClient,
  input: SupportRequestInput,
  companyId: string,
): Promise<{ action: 'created' | 'updated'; id: string }> =>
  upsertRecord(client, {
    objectNameSingular: 'jegaSupportRequest',
    objectNamePlural: 'jegaSupportRequests',
    keyField: 'requestId',
    keyValue: input.requestId,
    data: pruneUndefined({
      name: input.content?.slice(0, 80) ?? input.requestId,
      requestId: input.requestId,
      customerExternalId: input.customerExternalId,
      companyId,
      occurredAt: input.occurredAt,
      channel: input.channel,
      content: input.content,
      responseContent: input.responseContent,
      responderName: input.responderName,
      status: input.status,
      issueCategory: input.issueCategory,
      starRating: input.starRating,
      note: input.note,
      needsFollowUp: input.needsFollowUp,
      followUpDeadline: input.followUpDeadline,
    }),
  });

const upsertJegaUsageSnapshot = async (
  client: CoreApiClient,
  input: UsageSnapshotInput,
  companyId: string,
): Promise<{ action: 'created' | 'updated'; id: string }> =>
  upsertRecord(client, {
    objectNameSingular: 'jegaUsageSnapshot',
    objectNamePlural: 'jegaUsageSnapshots',
    keyField: 'snapshotId',
    keyValue: input.snapshotId,
    data: pruneUndefined({
      name: `${input.customerExternalId} - ${input.period ?? input.snapshotId}`,
      snapshotId: input.snapshotId,
      customerExternalId: input.customerExternalId,
      companyId,
      source: input.source,
      period: input.period,
      measuredAt: input.measuredAt,
      activeStatus: input.activeStatus,
      openCount: input.openCount,
      createdDrawingCount: input.createdDrawingCount,
      updatedDrawingCount: input.updatedDrawingCount,
      renderCount: input.renderCount,
      activeScore: input.activeScore,
      rawSummary: input.rawSummary,
    }),
  });

const upsertJegaGateCard = async (
  client: CoreApiClient,
  input: GateCardInput,
  companyId: string,
): Promise<{ action: 'created' | 'updated'; id: string }> =>
  upsertRecord(client, {
    objectNameSingular: 'jegaGateCard',
    objectNamePlural: 'jegaGateCards',
    keyField: 'externalId',
    keyValue: input.externalId,
    data: pruneUndefined({
      name: input.name,
      externalId: input.externalId,
      customerExternalId: input.customerExternalId,
      companyId,
      monthNumber: input.monthNumber,
      criteria: input.criteria,
      picName: input.picName,
      deadline: input.deadline,
      status: input.status,
      result: input.result,
      note: input.note,
      failureReason: input.failureReason,
      nextAction: input.nextAction,
      nextActionOwnerName: input.nextActionOwnerName,
      nextActionDeadline: input.nextActionDeadline,
    }),
  });

const findOrCreateCompany = async (
  client: CoreApiClient,
  input: { customerExternalId: string; customerName?: string },
): Promise<string> => {
  const existingCompanyId = await findRecordId(client, {
    objectNamePlural: 'companies',
    keyField: 'jegaCustomerId',
    keyValue: input.customerExternalId,
  });

  if (existingCompanyId !== undefined) {
    return existingCompanyId;
  }

  const result = await client.mutation({
    createCompany: {
      __args: {
        data: {
          name: input.customerName ?? input.customerExternalId,
          jegaCustomerId: input.customerExternalId,
          jegaLifecycleStage: JegaLifecycleStage.Intake,
          jegaCareStatus: JegaCareStatus.Onboarding,
        },
      },
      id: true,
    },
  } as any);

  const id = extractMutationId(result, 'createCompany');

  if (id === undefined) {
    throw new Error(`Failed to create Company ${input.customerExternalId}`);
  }

  return id;
};

const upsertRecord = async (
  client: CoreApiClient,
  options: {
    objectNameSingular: string;
    objectNamePlural: string;
    keyField: string;
    keyValue: string;
    data: Record<string, unknown>;
  },
): Promise<{ action: 'created' | 'updated'; id: string }> => {
  const existingId = await findRecordId(client, options);
  const capitalizedObjectName = capitalize(options.objectNameSingular);

  if (existingId !== undefined) {
    const mutationName = `update${capitalizedObjectName}`;

    const result = await client.mutation({
      [mutationName]: {
        __args: {
          id: existingId,
          data: options.data,
        },
        id: true,
      },
    } as any);

    return {
      action: 'updated',
      id: extractMutationId(result, mutationName) ?? existingId,
    };
  }

  const mutationName = `create${capitalizedObjectName}`;
  const result = await client.mutation({
    [mutationName]: {
      __args: {
        data: options.data,
      },
      id: true,
    },
  } as any);
  const id = extractMutationId(result, mutationName);

  if (id === undefined) {
    throw new Error(`Failed to create ${options.objectNameSingular}`);
  }

  return { action: 'created', id };
};

const findRecordId = async (
  client: CoreApiClient,
  options: { objectNamePlural: string; keyField: string; keyValue: string },
): Promise<string | undefined> => {
  const result = await client.query({
    [options.objectNamePlural]: {
      __args: {
        filter: {
          [options.keyField]: { eq: options.keyValue },
        },
        first: 1,
      },
      edges: { node: { id: true } },
    },
  } as any);

  return extractConnection<{ id: string }>(result, options.objectNamePlural)
    .edges[0]?.node.id;
};

const recomputeCompanyGateSummary = async (
  client: CoreApiClient,
  companyId: string,
): Promise<void> => {
  const result = await client.query({
    jegaGateCards: {
      __args: {
        filter: {
          companyId: { eq: companyId },
        },
        first: 100,
      },
      edges: {
        node: {
          name: true,
          status: true,
          result: true,
          deadline: true,
          nextAction: true,
        },
      },
    },
  } as any);
  const gates = extractConnection<GateSummaryRecord>(
    result,
    'jegaGateCards',
  ).edges.map((edge) => edge.node);

  await updateCompany(client, companyId, buildGateCompanySummary(gates));
};

const recomputeCompanySupportSummary = async (
  client: CoreApiClient,
  companyId: string,
): Promise<void> => {
  const result = await client.query({
    jegaSupportRequests: {
      __args: {
        filter: {
          companyId: { eq: companyId },
        },
        first: 100,
      },
      edges: {
        node: {
          status: true,
          occurredAt: true,
          starRating: true,
        },
      },
    },
  } as any);
  const requests = extractConnection<{
    status?: string | null;
    occurredAt?: string | null;
    starRating?: number | null;
  }>(result, 'jegaSupportRequests').edges.map((edge) => edge.node);
  const hasOpenIssue = requests.some(
    (request) => request.status !== JegaSupportStatus.Closed,
  );
  const hasLowRating = requests.some((request) =>
    isLowRating(request.starRating ?? undefined),
  );
  const supportTimes = requests
    .map((request) => request.occurredAt)
    .filter((occurredAt): occurredAt is string => typeof occurredAt === 'string')
    .sort();
  const lastSupportAt =
    supportTimes.length > 0 ? supportTimes[supportTimes.length - 1] : null;

  await updateCompany(client, companyId, {
    jegaLastSupportAt: lastSupportAt,
    jegaHasOpenIssue: hasOpenIssue,
    jegaCareStatus: careStatusFromSignals({ hasOpenIssue, hasLowRating }),
  });
};

const updateCompany = async (
  client: CoreApiClient,
  companyId: string,
  data: Record<string, unknown>,
): Promise<void> => {
  await client.mutation({
    updateCompany: {
      __args: {
        id: companyId,
        data: pruneUndefined(data),
      },
      id: true,
    },
  } as any);
};

const upsertSourceTask = async (
  client: CoreApiClient,
  input: {
    companyId: string;
    sourceObject: JegaTaskSourceObject;
    sourceExternalId: string;
    taskType: JegaTaskType;
    title: string;
    body: string;
    dueAt?: string;
  },
): Promise<void> => {
  const existingTaskId = await findTaskBySource(client, {
    sourceObject: input.sourceObject,
    sourceExternalId: input.sourceExternalId,
  });
  const data = pruneUndefined({
    title: input.title,
    bodyV2: toRichText(input.body),
    dueAt: input.dueAt,
    status: 'TODO',
    jegaTaskType: input.taskType,
    jegaSourceObject: input.sourceObject,
    jegaSourceExternalId: input.sourceExternalId,
  });

  const taskId =
    existingTaskId === undefined
      ? await createTask(client, data)
      : await updateTask(client, existingTaskId, data);

  await ensureTaskTargetForCompany(client, taskId, input.companyId);
};

const createTask = async (
  client: CoreApiClient,
  data: Record<string, unknown>,
): Promise<string> => {
  const result = await client.mutation({
    createTask: {
      __args: { data },
      id: true,
    },
  } as any);
  const id = extractMutationId(result, 'createTask');

  if (id === undefined) {
    throw new Error('Failed to create Task');
  }

  return id;
};

const findTaskBySource = async (
  client: CoreApiClient,
  input: {
    sourceObject: JegaTaskSourceObject;
    sourceExternalId: string;
  },
): Promise<string | undefined> => {
  const result = await client.query({
    tasks: {
      __args: {
        filter: {
          jegaSourceObject: { eq: input.sourceObject },
          jegaSourceExternalId: { eq: input.sourceExternalId },
        },
        first: 1,
      },
      edges: { node: { id: true } },
    },
  } as any);

  return extractConnection<{ id: string }>(result, 'tasks').edges[0]?.node.id;
};

const updateTask = async (
  client: CoreApiClient,
  taskId: string,
  data: Record<string, unknown>,
): Promise<string> => {
  await client.mutation({
    updateTask: {
      __args: {
        id: taskId,
        data,
      },
      id: true,
    },
  } as any);

  return taskId;
};

const ensureTaskTargetForCompany = async (
  client: CoreApiClient,
  taskId: string,
  companyId: string,
): Promise<void> => {
  const result = await client.query({
    taskTargets: {
      __args: {
        filter: {
          taskId: { eq: taskId },
          targetCompanyId: { eq: companyId },
        },
        first: 1,
      },
      edges: { node: { id: true } },
    },
  } as any);
  const existingTaskTargetId = extractConnection<{ id: string }>(
    result,
    'taskTargets',
  ).edges[0]?.node.id;

  if (existingTaskTargetId !== undefined) {
    return;
  }

  try {
    await client.mutation({
      createTaskTarget: {
        __args: {
          data: {
            taskId,
            targetCompanyId: companyId,
          },
        },
        id: true,
      },
    } as any);
  } catch (error) {
    console.warn(
      `[jega-cskh] Failed to link Task ${taskId} to Company ${companyId}: ${toErrorMessage(error)}`,
    );
  }
};

const isBlockingGateStatus = (status: JegaGateStatus): boolean =>
  [JegaGateStatus.Failed, JegaGateStatus.Overdue, JegaGateStatus.NeedsRetry].includes(
    status,
  );

const toRichText = (markdown: string) => ({
  markdown,
  blocknote: JSON.stringify([
    {
      id: 'jega-cskh-task',
      type: 'paragraph',
      props: {
        textColor: 'default',
        backgroundColor: 'default',
        textAlignment: 'left',
      },
      content: [{ type: 'text', text: markdown, styles: {} }],
      children: [],
    },
  ]),
});

const jsonResponse = (body: unknown, status = 200): Response =>
  new Response(body, {
    status,
    headers: {
      'content-type': 'application/json',
    },
  });

const getHeader = (
  headers: RoutePayload['headers'],
  headerName: string,
): string | undefined => {
  if (!headers) return undefined;

  const lowerHeaderName = headerName.toLowerCase();
  const entry = Object.entries(headers).find(
    ([key]) => key.toLowerCase() === lowerHeaderName,
  );

  return typeof entry?.[1] === 'string' ? entry[1] : undefined;
};

const extractConnection = <TNode>(
  result: unknown,
  fieldName: string,
): Connection<TNode> => {
  if (!isRecord(result)) return { edges: [] };

  const connection = result[fieldName];

  if (!isRecord(connection) || !Array.isArray(connection.edges)) {
    return { edges: [] };
  }

  return connection as Connection<TNode>;
};

const extractMutationId = (
  result: unknown,
  mutationName: string,
): string | undefined => {
  if (!isRecord(result)) return undefined;

  const record = result[mutationName];

  return isRecord(record) && typeof record.id === 'string'
    ? record.id
    : undefined;
};

const pruneUndefined = (input: Record<string, unknown>): Record<string, unknown> =>
  Object.fromEntries(
    Object.entries(input).filter(([, value]) => value !== undefined),
  );

const capitalize = (value: string): string =>
  value.length === 0 ? value : `${value[0].toUpperCase()}${value.slice(1)}`;

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

const toErrorMessage = (error: unknown): string => {
  if (error instanceof Error) return error.message;

  return typeof error === 'string' ? error : JSON.stringify(error);
};
