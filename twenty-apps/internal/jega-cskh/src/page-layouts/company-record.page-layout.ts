import {
  PageLayoutTabLayoutMode,
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  definePageLayout,
} from 'twenty-sdk/define';

import { JEGA_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS } from 'src/constants/universal-identifiers';

export default definePageLayout({
  universalIdentifier: JEGA_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS.companyRecord,
  name: 'Khách hàng CSKH JEGA',
  type: 'RECORD_PAGE',
  objectUniversalIdentifier:
    STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
  tabs: [
    {
      universalIdentifier: 'db4ce940-9024-4d3c-8be4-fb1699724772',
      title: 'CSKH JEGA',
      position: 0,
      icon: 'IconHeartHandshake',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '41663956-457e-4616-a90f-7d4a059d551f',
          title: 'Thông tin CSKH',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
          },
        },
      ],
    },
    {
      universalIdentifier: '00998c91-4fa5-4962-ae06-9db9e3f8b69d',
      title: 'Timeline',
      position: 100,
      icon: 'IconTimelineEvent',
      layoutMode: PageLayoutTabLayoutMode.CANVAS,
      widgets: [
        {
          universalIdentifier: '61c2d5f5-554c-40be-8667-cde1d4307329',
          title: 'Timeline',
          type: 'TIMELINE',
          configuration: {
            configurationType: 'TIMELINE',
          },
        },
      ],
    },
    {
      universalIdentifier: 'c4bfe88f-69c9-4ff3-8ffe-ba770c27621d',
      title: 'Tasks',
      position: 200,
      icon: 'IconCheckbox',
      layoutMode: PageLayoutTabLayoutMode.CANVAS,
      widgets: [
        {
          universalIdentifier: 'df33b554-9b6e-49d4-b8c1-450b3e61e19c',
          title: 'Tasks',
          type: 'TASKS',
          configuration: {
            configurationType: 'TASKS',
          },
        },
      ],
    },
  ],
});
