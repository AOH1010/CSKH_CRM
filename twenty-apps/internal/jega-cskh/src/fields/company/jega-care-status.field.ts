import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

import { JEGA_CARE_STATUS_OPTIONS, JegaCareStatus } from 'src/constants/options';
import { JEGA_FIELD_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaCareStatus,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.SELECT,
  name: 'jegaCareStatus',
  label: 'Trạng thái chăm sóc',
  description: 'Trạng thái chăm sóc tổng hợp cho CSKH.',
  icon: 'IconHeartHandshake',
  defaultValue: `'${JegaCareStatus.NotStarted}'`,
  options: JEGA_CARE_STATUS_OPTIONS,
});
