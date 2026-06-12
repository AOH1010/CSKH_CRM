import { defineLogicFunction, type RoutePayload } from 'twenty-sdk/define';

import { JEGA_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';
import { handleSupportRequestsBatchUpsert } from 'src/logic-functions/handlers/batch-upsert-handler';

const handler = async (event: RoutePayload) =>
  handleSupportRequestsBatchUpsert(event);

export default defineLogicFunction({
  universalIdentifier:
    JEGA_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIERS.supportRequestsBatchUpsert,
  name: 'jega-support-requests-batch-upsert',
  description: 'Batch upsert Yêu cầu hỗ trợ từ Google Sheet chuẩn hóa.',
  timeoutSeconds: 60,
  handler,
  httpRouteTriggerSettings: {
    path: '/jega/support-requests/batch-upsert',
    httpMethod: 'POST',
    isAuthRequired: false,
    forwardedRequestHeaders: ['authorization'],
  },
});
