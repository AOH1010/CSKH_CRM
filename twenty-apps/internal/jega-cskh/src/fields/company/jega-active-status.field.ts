import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

import { JEGA_ACTIVE_STATUS_OPTIONS, JegaActiveStatus } from 'src/constants/options';
import { JEGA_FIELD_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaActiveStatus,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.SELECT,
  name: 'jegaActiveStatus',
  label: 'Trạng thái active',
  description: 'Trạng thái active tổng hợp từ Usage Snapshot mới nhất.',
  icon: 'IconActivityHeartbeat',
  defaultValue: `'${JegaActiveStatus.Unknown}'`,
  options: JEGA_ACTIVE_STATUS_OPTIONS,
});
