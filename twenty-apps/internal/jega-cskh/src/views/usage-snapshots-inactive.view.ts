import { ViewFilterOperand, ViewType, defineView } from 'twenty-sdk/define';

import { JegaActiveStatus } from 'src/constants/options';
import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
  JEGA_VIEW_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: JEGA_VIEW_UNIVERSAL_IDENTIFIERS.usageSnapshotsInactive,
  name: 'Active giảm / Inactive',
  icon: 'IconActivityHeartbeat',
  objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.usageSnapshot,
  type: ViewType.TABLE,
  position: 0,
  fields: [
    {
      universalIdentifier: '0ee1e31a-fb47-4857-86e8-f267c4f11b6a',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.snapshotId,
      position: 0,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: 'da776b1e-3c06-448c-8b72-e6e3ab138299',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.company,
      position: 1,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: '1f6a5a1f-d1e5-49d5-aae2-ac938913c21b',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.period,
      position: 2,
      isVisible: true,
      size: 130,
    },
    {
      universalIdentifier: '6509a401-f199-4708-ba3b-aa7672e58399',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.activeStatus,
      position: 3,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: '6b35e62e-cdf6-4137-8c8a-cc020674b32f',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.activeScore,
      position: 4,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: '8bd2ccbb-88be-406d-ba64-76baac19b8e2',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.rawSummary,
      position: 5,
      isVisible: true,
      size: 360,
    },
  ],
  filters: [
    {
      universalIdentifier: '006df748-5e44-46c8-92b8-b6c597c73b78',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.usageSnapshot.activeStatus,
      operand: ViewFilterOperand.IS,
      value: [JegaActiveStatus.Decreasing, JegaActiveStatus.Inactive],
    },
  ],
});
