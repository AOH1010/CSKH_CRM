import { STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS, ViewType, defineView } from 'twenty-sdk/define';

import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_VIEW_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: JEGA_VIEW_UNIVERSAL_IDENTIFIERS.companyOverview,
  name: 'Khách hàng tổng quan',
  icon: 'IconBuilding',
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  type: ViewType.TABLE,
  position: 0,
  fields: [
    {
      universalIdentifier: 'bbfd3a60-4fab-4dc3-beee-a2eab22bb509',
      fieldMetadataUniversalIdentifier:
        STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.fields.name
          .universalIdentifier,
      position: 0,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: 'cc4204cc-5bf7-4f2d-96dc-bb9b40d88384',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaCustomerId,
      position: 1,
      isVisible: true,
      size: 140,
    },
    {
      universalIdentifier: '930f4461-7fa9-4d87-999a-e486f8c80d75',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaLifecycleStage,
      position: 2,
      isVisible: true,
      size: 170,
    },
    {
      universalIdentifier: '97e0bc5c-0c61-4ff1-bc41-4b78ff210faa',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaActiveStatus,
      position: 3,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: 'cfcb5ef2-96f3-4c23-8b70-8bfe4717f2e4',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaCareStatus,
      position: 4,
      isVisible: true,
      size: 170,
    },
    {
      universalIdentifier: '2e94a9b5-6c91-43b4-b3a3-b4e8936044ad',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaCurrentPicName,
      position: 5,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: '9e7d481c-fc65-4cb5-a6c2-49bd4cb20095',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaSaleOwnerName,
      position: 6,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: '44a7a77c-db04-450b-9f22-5230f976bda3',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaHealthScore,
      position: 7,
      isVisible: true,
      size: 110,
    },
    {
      universalIdentifier: '2b2726a7-dfb2-4e31-ad39-352bae63e8de',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaRenewalRisk,
      position: 8,
      isVisible: true,
      size: 130,
    },
    {
      universalIdentifier: '14d60c2f-92f4-4df2-b9af-22f9335130c3',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.company.jegaNextAction,
      position: 9,
      isVisible: true,
      size: 260,
    },
  ],
});
