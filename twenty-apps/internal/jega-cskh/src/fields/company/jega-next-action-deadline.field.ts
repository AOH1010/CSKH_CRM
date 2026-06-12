import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

import { JEGA_FIELD_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier:
    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaNextActionDeadline,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.DATE_TIME,
  name: 'jegaNextActionDeadline',
  label: 'Deadline hành động tiếp theo',
  description: 'Deadline cho hành động chăm sóc tiếp theo.',
  icon: 'IconCalendarDue',
  isNullable: true,
  defaultValue: null,
});
