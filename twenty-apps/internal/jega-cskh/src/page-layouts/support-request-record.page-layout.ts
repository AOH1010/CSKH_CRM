import { PageLayoutTabLayoutMode, definePageLayout } from 'twenty-sdk/define';

import {
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
  JEGA_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default definePageLayout({
  universalIdentifier:
    JEGA_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS.supportRequestRecord,
  name: 'Yêu cầu hỗ trợ',
  type: 'RECORD_PAGE',
  objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.supportRequest,
  tabs: [
    {
      universalIdentifier: '38ed2ae9-3594-430d-8b66-99f50894a6d6',
      title: 'Thông tin hỗ trợ',
      position: 0,
      icon: 'IconHeadset',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '25e449d0-bb33-42f4-a579-ac1a9724d264',
          title: 'Thông tin hỗ trợ',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
          },
        },
      ],
    },
  ],
});
