import { defineApplication } from 'twenty-sdk/define';

import { JEGA_APPLICATION_UNIVERSAL_IDENTIFIER } from 'src/constants/universal-identifiers';

export default defineApplication({
  universalIdentifier: JEGA_APPLICATION_UNIVERSAL_IDENTIFIER,
  displayName: 'CRM CSKH JEGA',
  description:
    'Theo dõi active, chăm sóc, Gate mềm và sync Google Sheet cho JEGA.',
  serverVariables: {
    JEGA_SYNC_TOKEN: {
      description:
        'Bearer token dùng để Apps Script đẩy dữ liệu JEGA/Zalo/active vào CRM CSKH.',
      isSecret: true,
      isRequired: true,
    },
  },
});
