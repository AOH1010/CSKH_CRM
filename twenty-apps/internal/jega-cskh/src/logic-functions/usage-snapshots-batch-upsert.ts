import { defineLogicFunction, type RoutePayload } from 'twenty-sdk/define';

import { JEGA_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';
import { handleUsageSnapshotsBatchUpsert } from 'src/logic-functions/handlers/batch-upsert-handler';

const handler = async (event: RoutePayload) =>
  handleUsageSnapshotsBatchUpsert(event);

export default defineLogicFunction({
  universalIdentifier:
    JEGA_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIERS.usageSnapshotsBatchUpsert,
  name: 'jega-usage-snapshots-batch-upsert',
  description: 'Batch upsert Usage Snapshot từ Google Sheet chuẩn hóa.',
  timeoutSeconds: 60,
  handler,
  httpRouteTriggerSettings: {
    path: '/jega/usage-snapshots/batch-upsert',
    httpMethod: 'POST',
    isAuthRequired: false,
    forwardedRequestHeaders: ['authorization'],
  },
});
