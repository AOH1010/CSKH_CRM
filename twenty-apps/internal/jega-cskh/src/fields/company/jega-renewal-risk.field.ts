import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

import { JEGA_RENEWAL_RISK_OPTIONS, JegaRenewalRisk } from 'src/constants/options';
import { JEGA_FIELD_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier: JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaRenewalRisk,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.SELECT,
  name: 'jegaRenewalRisk',
  label: 'Rủi ro tái ký',
  description: 'Mức rủi ro tái ký tổng hợp.',
  icon: 'IconAlertTriangle',
  defaultValue: `'${JegaRenewalRisk.Low}'`,
  options: JEGA_RENEWAL_RISK_OPTIONS,
});
