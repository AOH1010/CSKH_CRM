import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

import { JEGA_FIELD_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier:
    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaLastSupportAt,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.DATE_TIME,
  name: 'jegaLastSupportAt',
  label: 'Lần hỗ trợ gần nhất',
  description: 'Thời điểm yêu cầu hỗ trợ gần nhất.',
  icon: 'IconHeadset',
  isNullable: true,
  defaultValue: null,
});
