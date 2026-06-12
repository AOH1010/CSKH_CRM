import { defineIndex } from 'twenty-sdk/define';

import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_INDEX_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineIndex({
  universalIdentifier: JEGA_INDEX_UNIVERSAL_IDENTIFIERS.supportRequestId,
  objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.supportRequest,
  fields: [
    {
      universalIdentifier: 'dd9ef546-b29b-40b5-803c-3a21c986156c',
      fieldUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.requestId,
    },
  ],
});
