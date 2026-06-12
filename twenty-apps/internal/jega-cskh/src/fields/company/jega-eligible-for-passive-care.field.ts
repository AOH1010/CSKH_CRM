import {
  FieldType,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  defineField,
} from 'twenty-sdk/define';

import { JEGA_FIELD_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';

export default defineField({
  universalIdentifier:
    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaEligibleForPassiveCare,
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: FieldType.BOOLEAN,
  name: 'jegaEligibleForPassiveCare',
  label: 'Đủ điều kiện sang chăm sóc bị động',
  description: 'Đánh dấu khách hàng đã qua Gate và đủ điều kiện chăm sóc duy trì.',
  icon: 'IconCircleCheck',
  defaultValue: false,
});
