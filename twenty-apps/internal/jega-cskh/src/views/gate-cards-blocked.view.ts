import { ViewFilterOperand, ViewType, defineView } from 'twenty-sdk/define';

import { JegaGateStatus } from 'src/constants/options';
import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
  JEGA_VIEW_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: JEGA_VIEW_UNIVERSAL_IDENTIFIERS.gateCardsBlocked,
  name: 'Thẻ Gate đang vướng',
  icon: 'IconAlertTriangle',
  objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.gateCard,
  type: ViewType.TABLE,
  position: 1,
  fields: [
    {
      universalIdentifier: '5a4c6875-0780-48f0-bdec-09cbdf9d50b1',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.name,
      position: 0,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: '86225ec3-129e-4b79-91c4-e5df58670a47',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.company,
      position: 1,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: '53abbf0c-8468-46d7-b78a-c33cfc8982cc',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.status,
      position: 2,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: '4bffaf3e-4ecf-4253-a132-6e6ecf0a1ac2',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.failureReason,
      position: 3,
      isVisible: true,
      size: 260,
    },
    {
      universalIdentifier: '32bc5a00-d7f5-45d9-8ec2-cd5735b8dc8d',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.nextAction,
      position: 4,
      isVisible: true,
      size: 260,
    },
  ],
  filters: [
    {
      universalIdentifier: 'b5997f7d-5701-48fa-a973-a30c0a49725a',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.status,
      operand: ViewFilterOperand.IS,
      value: [
        JegaGateStatus.Failed,
        JegaGateStatus.Overdue,
        JegaGateStatus.NeedsRetry,
      ],
    },
  ],
});
