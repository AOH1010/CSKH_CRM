import { ViewFilterOperand, ViewType, defineView } from 'twenty-sdk/define';

import {
  JEGA_FIELD_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
  JEGA_VIEW_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineView({
  universalIdentifier: JEGA_VIEW_UNIVERSAL_IDENTIFIERS.supportRequestsLowRating,
  name: 'Rating thấp',
  icon: 'IconStarOff',
  objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.supportRequest,
  type: ViewType.TABLE,
  position: 1,
  fields: [
    {
      universalIdentifier: '74e3cf36-0076-4ba3-b114-afe972c30817',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.requestId,
      position: 0,
      isVisible: true,
      size: 150,
    },
    {
      universalIdentifier: 'f590c01c-8bab-477f-857b-a452fb83a718',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.company,
      position: 1,
      isVisible: true,
      size: 220,
    },
    {
      universalIdentifier: 'deef15d7-9797-4296-8b2d-21936c1efefa',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.starRating,
      position: 2,
      isVisible: true,
      size: 120,
    },
    {
      universalIdentifier: 'dc8cde1b-80ea-41a0-8607-250908054770',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.responseContent,
      position: 3,
      isVisible: true,
      size: 360,
    },
    {
      universalIdentifier: '3f3937a3-aabc-431b-b09f-756d656c9c8e',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.followUpDeadline,
      position: 4,
      isVisible: true,
      size: 160,
    },
  ],
  filters: [
    {
      universalIdentifier: '7b0244d2-f99c-45c9-b024-98198108797c',
      fieldMetadataUniversalIdentifier:
        JEGA_FIELD_UNIVERSAL_IDENTIFIERS.supportRequest.starRating,
      operand: ViewFilterOperand.LESS_THAN_OR_EQUAL,
      value: '2',
    },
  ],
});
