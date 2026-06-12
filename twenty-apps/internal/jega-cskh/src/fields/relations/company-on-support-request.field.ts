import {
  FieldType,
  OnDeleteAction,
  RelationType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.company,
  objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.supportRequest,
  type: FieldType.RELATION,
  name: 'company',
  label: 'Khách hàng',
  icon: 'IconBuilding',
  relationTargetObjectMetadataUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  relationTargetFieldMetadataUniversalIdentifier:
    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaSupportRequests,
  universalSettings: {
    relationType: RelationType.MANY_TO_ONE,
    onDelete: OnDeleteAction.SET_NULL,
    joinColumnName: 'companyId',
  },
});
