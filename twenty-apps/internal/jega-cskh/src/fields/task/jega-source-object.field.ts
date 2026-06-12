import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

import { JEGA_TASK_SOURCE_OBJECT_OPTIONS } from 'src/constants/options';
import { JEGA_FIELD_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.task.jegaSourceObject,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
  type: FieldType.SELECT,
  name: 'jegaSourceObject',
  label: 'Object nguồn JEGA',
  description: 'Object nguồn đã tạo task này.',
  icon: 'IconDatabase',
  isNullable: true,
  options: JEGA_TASK_SOURCE_OBJECT_OPTIONS,
});
