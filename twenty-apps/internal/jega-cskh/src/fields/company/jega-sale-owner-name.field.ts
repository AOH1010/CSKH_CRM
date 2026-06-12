import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

import { JEGA_FIELD_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier:
    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaSaleOwnerName,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.TEXT,
  name: 'jegaSaleOwnerName',
  label: 'Sale phụ trách',
  description: 'Sale phụ trách hợp đồng/tái ký.',
  icon: 'IconBriefcase',
  isNullable: true,
});
