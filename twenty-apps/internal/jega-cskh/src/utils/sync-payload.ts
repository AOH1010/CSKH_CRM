import {
  JegaActiveStatus,
  JegaCareStatus,
  JegaGateResult,
  JegaGateStatus,
  JegaRenewalRisk,
  JegaSupportStatus,
} from 'src/constants/options';

export type SheetRecord = Record<string, unknown>;

export type SupportRequestInput = {
  requestId: string;
  customerExternalId: string;
  customerName?: string;
  occurredAt?: string;
  channel?: string;
  content?: string;
  responseContent?: string;
  responderName?: string;
  status: JegaSupportStatus;
  issueCategory?: string;
  starRating?: number;
  note?: string;
  needsFollowUp: boolean;
  followUpDeadline?: string;
};

export type UsageSnapshotInput = {
  snapshotId: string;
  customerExternalId: string;
  customerName?: string;
  source?: string;
  period?: string;
  measuredAt?: string;
  activeStatus: JegaActiveStatus;
  openCount?: number;
  createdDrawingCount?: number;
  updatedDrawingCount?: number;
  renderCount?: number;
  activeScore: number;
  rawSummary?: string;
};

export type GateCardInput = {
  externalId: string;
  customerExternalId: string;
  customerName?: string;
  name: string;
  monthNumber?: number;
  criteria?: string;
  picName?: string;
  deadline?: string;
  status: JegaGateStatus;
  result: JegaGateResult;
  note?: string;
  failureReason?: string;
  nextAction?: string;
  nextActionOwnerName?: string;
  nextActionDeadline?: string;
};

const FIELD_ALIASES = {
  customerExternalId: [
    'customer_external_id',
    'customerExternalId',
    'ma_kh_jega',
    'Mã KH JEGA',
    'Mã KH',
    'customer_id',
  ],
  customerName: [
    'customer_name',
    'customerName',
    'ten_khach_hang',
    'Tên khách hàng',
    'Khách hàng',
  ],
} as const;

export const extractRecords = (body: unknown): SheetRecord[] => {
  if (Array.isArray(body)) {
    return body.filter(isSheetRecord);
  }

  if (!isSheetRecord(body)) {
    return [];
  }

  const records = body.records ?? body.rows ?? body.data;

  return Array.isArray(records) ? records.filter(isSheetRecord) : [body];
};

export const mapSupportRequestRecord = (
  record: SheetRecord,
): SupportRequestInput => {
  const requestId = requireString(record, [
    'request_id',
    'requestId',
    'id_request',
    'ID request',
    'external_id',
  ]);
  const customerExternalId = requireString(
    record,
    FIELD_ALIASES.customerExternalId,
  );
  const starRating = readNumber(record, [
    'star_rating',
    'starRating',
    'rating',
    'Đánh giá sao',
  ]);

  return {
    requestId,
    customerExternalId,
    customerName: readString(record, FIELD_ALIASES.customerName),
    occurredAt: readDateTime(record, ['occurred_at', 'time', 'Thời gian']),
    channel: readString(record, ['channel', 'Kênh']),
    content: readString(record, ['content', 'Nội dung']),
    responseContent: readString(record, [
      'response_content',
      'responseContent',
      'Nội dung phản hồi',
    ]),
    responderName: readString(record, [
      'responder_name',
      'responderName',
      'Người phản hồi',
    ]),
    status: normalizeSupportStatus(readString(record, ['status', 'Trạng thái'])),
    issueCategory: readString(record, [
      'issue_category',
      'issueCategory',
      'Nhóm vấn đề',
    ]),
    starRating,
    note: readString(record, ['note', 'Note']),
    needsFollowUp:
      readBoolean(record, ['needs_follow_up', 'needsFollowUp', 'Cần follow-up']) ??
      isLowRating(starRating),
    followUpDeadline: readDateTime(record, [
      'follow_up_deadline',
      'followUpDeadline',
      'Deadline follow-up',
    ]),
  };
};

export const mapUsageSnapshotRecord = (
  record: SheetRecord,
): UsageSnapshotInput => {
  const customerExternalId = requireString(
    record,
    FIELD_ALIASES.customerExternalId,
  );
  const period = readString(record, ['period', 'Kỳ dữ liệu']);
  const openCount = readNumber(record, ['open_count', 'openCount', 'Số lần mở bản']);
  const createdDrawingCount = readNumber(record, [
    'created_drawing_count',
    'createdDrawingCount',
    'Số bản vẽ tạo mới',
  ]);
  const updatedDrawingCount = readNumber(record, [
    'updated_drawing_count',
    'updatedDrawingCount',
    'Số bản vẽ cập nhật',
  ]);
  const renderCount = readNumber(record, [
    'render_count',
    'renderCount',
    'Số lần render',
  ]);
  const activeScore =
    readNumber(record, ['active_score', 'activeScore', 'Điểm active']) ??
    calculateActiveScore({
      openCount,
      createdDrawingCount,
      updatedDrawingCount,
      renderCount,
    });

  const snapshotId =
    readString(record, ['snapshot_id', 'snapshotId', 'ID snapshot', 'external_id']) ??
    `${customerExternalId}:${period ?? 'latest'}`;

  return {
    snapshotId,
    customerExternalId,
    customerName: readString(record, FIELD_ALIASES.customerName),
    source: readString(record, ['source', 'Nguồn']),
    period,
    measuredAt: readDateTime(record, ['measured_at', 'measuredAt', 'Thời điểm đo']),
    activeStatus: normalizeActiveStatus(
      readString(record, ['active_status', 'activeStatus', 'Active status']),
      activeScore,
    ),
    openCount,
    createdDrawingCount,
    updatedDrawingCount,
    renderCount,
    activeScore,
    rawSummary: readString(record, ['raw_summary', 'rawSummary', 'Raw summary ngắn']),
  };
};

export const mapGateCardRecord = (record: SheetRecord): GateCardInput => {
  const customerExternalId = requireString(
    record,
    FIELD_ALIASES.customerExternalId,
  );
  const name = requireString(record, ['name', 'gate_name', 'Tên Gate']);
  const monthNumber = readNumber(record, [
    'month_number',
    'monthNumber',
    'Tháng áp dụng',
  ]);
  const externalId =
    readString(record, ['external_id', 'externalId', 'ID Gate external']) ??
    `${customerExternalId}:${monthNumber ?? 'x'}:${name}`;

  return {
    externalId,
    customerExternalId,
    customerName: readString(record, FIELD_ALIASES.customerName),
    name,
    monthNumber,
    criteria: readString(record, ['criteria', 'Tiêu chí Gate']),
    picName: readString(record, ['pic_name', 'picName', 'PIC']),
    deadline: readDateTime(record, ['deadline', 'Deadline']),
    status: normalizeGateStatus(readString(record, ['status', 'Trạng thái'])),
    result: normalizeGateResult(readString(record, ['result', 'Kết quả'])),
    note: readString(record, ['note', 'Note']),
    failureReason: readString(record, [
      'failure_reason',
      'failureReason',
      'Lý do chưa đạt',
    ]),
    nextAction: readString(record, ['next_action', 'nextAction', 'Hành động tiếp theo']),
    nextActionOwnerName: readString(record, [
      'next_action_owner_name',
      'nextActionOwnerName',
      'Owner',
    ]),
    nextActionDeadline: readDateTime(record, [
      'next_action_deadline',
      'nextActionDeadline',
      'Deadline hành động',
    ]),
  };
};

export const isLowRating = (starRating: number | undefined): boolean =>
  typeof starRating === 'number' && starRating <= 2;

export const calculateActiveScore = ({
  openCount,
  createdDrawingCount,
  updatedDrawingCount,
  renderCount,
}: {
  openCount?: number;
  createdDrawingCount?: number;
  updatedDrawingCount?: number;
  renderCount?: number;
}): number => {
  let score = 0;

  if ((openCount ?? 0) > 10) score += 25;
  if ((createdDrawingCount ?? 0) > 3) score += 25;
  if ((updatedDrawingCount ?? 0) > 10) score += 25;
  if ((renderCount ?? 0) > 10) score += 25;

  return score;
};

export const renewalRiskFromActive = (
  activeStatus: JegaActiveStatus,
  activeScore: number,
): JegaRenewalRisk => {
  if (activeStatus === JegaActiveStatus.Inactive || activeScore < 40) {
    return JegaRenewalRisk.High;
  }

  if (activeStatus === JegaActiveStatus.Decreasing || activeScore < 70) {
    return JegaRenewalRisk.Medium;
  }

  return JegaRenewalRisk.Low;
};

export const careStatusFromSignals = ({
  hasOpenIssue,
  hasLowRating,
  activeStatus,
}: {
  hasOpenIssue?: boolean;
  hasLowRating?: boolean;
  activeStatus?: JegaActiveStatus;
}): JegaCareStatus => {
  if (
    hasLowRating === true ||
    activeStatus === JegaActiveStatus.Inactive ||
    activeStatus === JegaActiveStatus.Decreasing
  ) {
    return JegaCareStatus.NeedsIntervention;
  }

  if (hasOpenIssue === true) {
    return JegaCareStatus.Supporting;
  }

  return JegaCareStatus.Maintenance;
};

const normalizeActiveStatus = (
  value: string | undefined,
  activeScore: number,
): JegaActiveStatus => {
  const normalized = normalizeText(value);

  if (['active', 'dang su dung', 'su dung duoc'].includes(normalized)) {
    return JegaActiveStatus.Active;
  }

  if (['giam active', 'active giam', 'decreasing', 'reduced'].includes(normalized)) {
    return JegaActiveStatus.Decreasing;
  }

  if (['inactive', 'khong su dung', 'khong active'].includes(normalized)) {
    return JegaActiveStatus.Inactive;
  }

  if (activeScore >= 70) return JegaActiveStatus.Active;
  if (activeScore >= 40) return JegaActiveStatus.Decreasing;
  if (activeScore > 0) return JegaActiveStatus.Inactive;

  return JegaActiveStatus.Unknown;
};

const normalizeGateStatus = (value: string | undefined): JegaGateStatus => {
  const normalized = normalizeText(value);

  if (['dang xu ly', 'in progress'].includes(normalized)) {
    return JegaGateStatus.InProgress;
  }

  if (['dat', 'passed', 'done'].includes(normalized)) {
    return JegaGateStatus.Passed;
  }

  if (['khong dat', 'failed', 'fail'].includes(normalized)) {
    return JegaGateStatus.Failed;
  }

  if (['qua han', 'overdue'].includes(normalized)) {
    return JegaGateStatus.Overdue;
  }

  if (['can xu ly lai', 'retry', 'can follow up'].includes(normalized)) {
    return JegaGateStatus.NeedsRetry;
  }

  return JegaGateStatus.NotStarted;
};

const normalizeGateResult = (value: string | undefined): JegaGateResult => {
  const normalized = normalizeText(value);

  if (['dat', 'passed', 'pass'].includes(normalized)) {
    return JegaGateResult.Passed;
  }

  if (['khong dat', 'failed', 'fail'].includes(normalized)) {
    return JegaGateResult.Failed;
  }

  if (['bo qua', 'skip', 'skipped'].includes(normalized)) {
    return JegaGateResult.Skipped;
  }

  return JegaGateResult.Unknown;
};

const normalizeSupportStatus = (value: string | undefined): JegaSupportStatus => {
  const normalized = normalizeText(value);

  if (['dang xu ly', 'in progress'].includes(normalized)) {
    return JegaSupportStatus.InProgress;
  }

  if (['cho khach', 'waiting for customer'].includes(normalized)) {
    return JegaSupportStatus.WaitingForCustomer;
  }

  if (['da phan hoi', 'responded'].includes(normalized)) {
    return JegaSupportStatus.Responded;
  }

  if (['da dong', 'closed', 'done'].includes(normalized)) {
    return JegaSupportStatus.Closed;
  }

  return JegaSupportStatus.Open;
};

const requireString = (
  record: SheetRecord,
  aliases: readonly string[],
): string => {
  const value = readString(record, aliases);

  if (value === undefined) {
    throw new Error(`Missing required field: ${aliases[0]}`);
  }

  return value;
};

const readString = (
  record: SheetRecord,
  aliases: readonly string[],
): string | undefined => {
  for (const alias of aliases) {
    const value = record[alias];

    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }

    if (typeof value === 'number' && Number.isFinite(value)) {
      return String(value);
    }
  }

  return undefined;
};

const readNumber = (
  record: SheetRecord,
  aliases: readonly string[],
): number | undefined => {
  const raw = readString(record, aliases);

  if (raw === undefined) return undefined;

  const numberValue = Number(raw.replace(',', '.'));

  return Number.isFinite(numberValue) ? numberValue : undefined;
};

const readBoolean = (
  record: SheetRecord,
  aliases: readonly string[],
): boolean | undefined => {
  const raw = readString(record, aliases);

  if (raw === undefined) return undefined;

  const normalized = normalizeText(raw);

  if (['true', '1', 'yes', 'co', 'can', 'x'].includes(normalized)) return true;
  if (['false', '0', 'no', 'khong'].includes(normalized)) return false;

  return undefined;
};

const readDateTime = (
  record: SheetRecord,
  aliases: readonly string[],
): string | undefined => {
  const raw = readString(record, aliases);

  if (raw === undefined) return undefined;

  const date = new Date(raw);

  if (Number.isNaN(date.getTime())) {
    return undefined;
  }

  return date.toISOString();
};

const normalizeText = (value: string | undefined): string =>
  (value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .trim()
    .toLowerCase();

const isSheetRecord = (value: unknown): value is SheetRecord =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
