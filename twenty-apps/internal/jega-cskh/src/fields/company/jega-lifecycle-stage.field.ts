import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

import { JEGA_LIFECYCLE_OPTIONS, JegaLifecycleStage } from 'src/constants/options';
import { JEGA_FIELD_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier:
    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaLifecycleStage,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.SELECT,
  name: 'jegaLifecycleStage',
  label: 'Giai đoạn vòng đời',
  description: 'Giai đoạn chăm sóc hiện tại của khách hàng.',
  icon: 'IconRoute',
  defaultValue: `'${JegaLifecycleStage.Intake}'`,
  options: JEGA_LIFECYCLE_OPTIONS,
});
