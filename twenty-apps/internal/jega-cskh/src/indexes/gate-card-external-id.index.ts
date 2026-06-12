import { defineIndex } from 'twenty-sdk/define';

import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_INDEX_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineIndex({
  universalIdentifier: JEGA_INDEX_UNIVERSAL_IDENTIFIERS.gateCardExternalId,
  objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.gateCard,
  fields: [
    {
      universalIdentifier: 'caf2a998-5e63-48ba-8f79-b4d459675759',
      fieldUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.externalId,
    },
  ],
});
