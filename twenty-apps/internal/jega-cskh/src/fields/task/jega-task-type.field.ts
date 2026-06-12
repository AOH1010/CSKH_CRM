import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

import { JEGA_TASK_TYPE_OPTIONS } from 'src/constants/options';
import { JEGA_FIELD_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.task.jegaTaskType,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
  type: FieldType.SELECT,
  name: 'jegaTaskType',
  label: 'Loại task JEGA',
  description: 'Loại task tự tạo từ workflow CSKH JEGA.',
  icon: 'IconChecklist',
  isNullable: true,
  options: JEGA_TASK_TYPE_OPTIONS,
});
