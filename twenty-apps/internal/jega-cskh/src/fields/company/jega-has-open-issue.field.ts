import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

import { JEGA_FIELD_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaHasOpenIssue,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: 'jegaHasOpenIssue',
  label: 'Có issue mở',
  description: 'Có yêu cầu hỗ trợ chưa đóng.',
  icon: 'IconAlertCircle',
  defaultValue: false,
});
