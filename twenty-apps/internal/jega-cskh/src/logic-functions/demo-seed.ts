import { defineLogicFunction, type RoutePayload } from 'twenty-sdk/define';
import { Response } from 'twenty-sdk/logic-function';

import { JEGA_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';
import {
  demoGateCardRecords,
  demoRecordCounts,
  demoSupportRequestRecords,
  demoUsageSnapshotRecords,
} from 'src/data/demo-records';
import {
  handleGateCardsBatchUpsert,
  handleSupportRequestsBatchUpsert,
  handleUsageSnapshotsBatchUpsert,
} from 'src/logic-functions/handlers/batch-upsert-handler';

const handler = async (event: RoutePayload) => {
  const startedAt = new Date().toISOString();
  const usageSnapshots = await handleUsageSnapshotsBatchUpsert({
    ...event,
    body: { records: demoUsageSnapshotRecords },
  });
  const gateCards = await handleGateCardsBatchUpsert({
    ...event,
    body: { records: demoGateCardRecords },
  });
  const supportRequests = await handleSupportRequestsBatchUpsert({
    ...event,
    body: { records: demoSupportRequestRecords },
  });

  const status = [usageSnapshots, gateCards, supportRequests].some(
    (response) => (response.status ?? 200) >= 400,
  )
    ? 207
    : 200;

  return new Response(
    {
      kind: 'demo-seed',
      startedAt,
      finishedAt: new Date().toISOString(),
      expected: demoRecordCounts,
      results: {
        usageSnapshots: usageSnapshots.body,
        gateCards: gateCards.body,
        supportRequests: supportRequests.body,
      },
    },
    {
      status,
      headers: {
        'content-type': 'application/json',
      },
    },
  );
};

export default defineLogicFunction({
  universalIdentifier: JEGA_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIERS.demoSeed,
  name: 'jega-demo-seed',
  description: 'Seed data demo trực tiếp vào CRM CSKH JEGA để demo dashboard MVP.',
  timeoutSeconds: 120,
  handler,
  httpRouteTriggerSettings: {
    path: '/jega/demo/seed',
    httpMethod: 'POST',
    isAuthRequired: false,
    forwardedRequestHeaders: ['authorization'],
  },
});
