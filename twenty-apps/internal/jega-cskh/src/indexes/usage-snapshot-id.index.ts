import { defineIndex } from 'twenty-sdk/define';

import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_INDEX_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineIndex({
  universalIdentifier: JEGA_INDEX_UNIVERSAL_IDENTIFIERS.usageSnapshotId,
  objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.usageSnapshot,
  fields: [
    {
      universalIdentifier: '67f5fe08-8f17-47e9-aea8-5a5238e03325',
      fieldUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.snapshotId,
    },
  ],
});
