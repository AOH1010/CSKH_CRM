import { STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS, defineIndex } from 'twenty-sdk/define';

import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_INDEX_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineIndex({
  universalIdentifier: JEGA_INDEX_UNIVERSAL_IDENTIFIERS.companyCustomerId,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  fields: [
    {
      universalIdentifier: 'a8072c38-b985-43c0-a062-fecafe904f3e',
      fieldUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaCustomerId,
    },
  ],
});
