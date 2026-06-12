import { ViewType, defineView } from 'twenty-sdk/define';

import { JegaGateStatus } from 'src/constants/options';
import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
  JEGA_VIEW_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: JEGA_VIEW_UNIVERSAL_IDENTIFIERS.gateCardsBoard,
  name: 'Thẻ Gate theo trạng thái',
  icon: 'IconLayoutKanban',
  objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.gateCard,
  type: ViewType.KANBAN,
  position: 0,
  mainGroupByFieldMetadataUniversalIdentifier:
    JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.status,
  fields: [
    {
      universalIdentifier: '3a6794ac-e592-4fd4-8d69-02c10ef804e6',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.company,
      position: 0,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: 'c66869ec-fe38-436f-9213-fcfd1f4fe29c',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.monthNumber,
      position: 1,
      isVisible: true,
      size: 100,
    },
    {
      universalIdentifier: 'a34ea0c7-b055-4fc4-a35b-565aacac988b',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.deadline,
      position: 2,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: 'df104c10-fa3a-4de6-a72d-7797c9e5e56c',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.gateCard.nextAction,
      position: 3,
      isVisible: true,
      size: 260,
    },
  ],
  groups: [
    {
      universalIdentifier: 'a4de65ad-03de-4824-bb81-a138aa27e926',
      fieldValue: JegaGateStatus.NotStarted,
      position: 0,
      isVisible: true,
    },
    {
      universalIdentifier: 'd0871fd0-68d0-4290-b05b-940696a7d53b',
      fieldValue: JegaGateStatus.InProgress,
      position: 1,
      isVisible: true,
    },
    {
      universalIdentifier: 'a29380c1-148e-492f-9113-c66f0f8b08a2',
      fieldValue: JegaGateStatus.Passed,
      position: 2,
      isVisible: true,
    },
    {
      universalIdentifier: 'd019c59b-c796-4ce6-a3d8-25b47cc34323',
      fieldValue: JegaGateStatus.Failed,
      position: 3,
      isVisible: true,
    },
    {
      universalIdentifier: '96c3ff4f-24ab-4a9a-8edd-5453fa01753c',
      fieldValue: JegaGateStatus.Overdue,
      position: 4,
      isVisible: true,
    },
    {
      universalIdentifier: '35c25876-94d3-426e-a2b2-9d51e7d00f12',
      fieldValue: JegaGateStatus.NeedsRetry,
      position: 5,
      isVisible: true,
    },
  ],
});
