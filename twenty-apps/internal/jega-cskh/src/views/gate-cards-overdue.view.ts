import { ViewFilterOperand, ViewType, defineView } from 'twenty-sdk/define';

import { JegaGateStatus } from 'src/constants/options';
import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
  JEGA_VIEW_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: JEGA_VIEW_UNIVERSAL_IDENTIFIERS.gateCardsOverdue,
  name: 'Gate quá hạn',
  icon: 'IconCalendarExclamation',
  objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.gateCard,
  type: ViewType.TABLE,
  position: 2,
  fields: [
    {
      universalIdentifier: '9506dde9-8c56-4705-b321-9fd02596b262',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.name,
      position: 0,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: 'e1080d9f-25bd-4a93-a10c-46d9224cc561',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.company,
      position: 1,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: 'e32567a6-9087-4c46-9e5c-e004f42714e0',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.deadline,
      position: 2,
      isVisible: true,
      size: 160,
    },
    {
      universalIdentifier: '0f441327-24ef-4341-964e-ae8d07e4d7d7',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.picName,
      position: 3,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: 'd7d9feef-4ece-4482-9dda-da504b90f1c2',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.nextAction,
      position: 4,
      isVisible: true,
      size: 260,
    },
  ],
  filters: [
    {
      universalIdentifier: '1cf4f7de-65dc-44a6-a11e-cbd7445f26c0',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.status,
      operand: ViewFilterOperand.IS,
      value: [JegaGateStatus.Overdue],
    },
  ],
});
