import { defineLogicFunction, type RoutePayload } from 'twenty-sdk/define';

import { JEGA_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';
import { handleGateCardsBatchUpsert } from 'src/logic-functions/handlers/batch-upsert-handler';

const handler = async (event: RoutePayload) => handleGateCardsBatchUpsert(event);

export default defineLogicFunction({
  universalIdentifier:
    JEGA_LOGIC_FUNCTION_UNIVERSAL_IDENTIFIERS.gateCardsBatchUpsert,
  name: 'jega-gate-cards-batch-upsert',
  description: 'Batch upsert Thẻ Gate chăm sóc từ Google Sheet chuẩn hóa.',
  timeoutSeconds: 60,
  handler,
  httpRouteTriggerSettings: {
    path: '/jega/gate-cards/batch-upsert',
    httpMethod: 'POST',
    isAuthRequired: false,
    forwardedRequestHeaders: ['authorization'],
  },
});
