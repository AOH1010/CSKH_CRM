import { ViewFilterOperand, ViewType, defineView } from 'twenty-sdk/define';

import { JegaSupportStatus } from 'src/constants/options';
import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
  JEGA_VIEW_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: JEGA_VIEW_UNIVERSAL_IDENTIFIERS.supportRequestsOpen,
  name: 'Yêu cầu hỗ trợ đang mở',
  icon: 'IconHeadset',
  objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.supportRequest,
  type: ViewType.TABLE,
  position: 0,
  fields: [
    {
      universalIdentifier: 'edc9878e-ef12-4e6b-a912-ba5c3b531536',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.requestId,
      position: 0,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: 'b895880f-18b2-4c25-b30c-446d38559df0',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.company,
      position: 1,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: 'e0539804-40db-451d-bbfe-5f40bcb970bb',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.status,
      position: 2,
      isVisible: true,
      size: 140,
    },
    {
      universalIdentifier: 'f608fd68-22b2-4305-8eb5-26316db978d5',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.issueCategory,
      position: 3,
      isVisible: true,
      size: 170,
    },
    {
      universalIdentifier: '440452bb-ce05-4ec1-aa47-5561d93adccc',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.content,
      position: 4,
      isVisible: true,
      size: 360,
    },
  ],
  filters: [
    {
      universalIdentifier: '2e1e0f71-f08d-41d7-939d-25558b8fd81b',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.status,
      operand: ViewFilterOperand.IS,
      value: [
        JegaSupportStatus.Open,
        JegaSupportStatus.InProgress,
        JegaSupportStatus.WaitingForCustomer,
      ],
    },
  ],
});
