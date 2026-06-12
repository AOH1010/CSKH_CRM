import {
  FieldType,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier:
    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaSupportRequests,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.RELATION,
  name: 'jegaSupportRequests',
  label: 'Yêu cầu hỗ trợ',
  icon: 'IconHeadset',
  relationTargetObjectMetadataUniversalIdentifier:
    JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.supportRequest,
  relationTargetFieldMetadataUniversalIdentifier:
    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.company,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
