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
  universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaGateCards,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.RELATION,
  name: 'jegaGateCards',
  label: 'Thẻ Gate chăm sóc',
  icon: 'IconCards',
  relationTargetObjectMetadataUniversalIdentifier:
    JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.gateCard,
  relationTargetFieldMetadataUniversalIdentifier:
    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.company,
  universalSettings: {
    relationType: RelationType.ONE_TO_MANY,
  },
});
