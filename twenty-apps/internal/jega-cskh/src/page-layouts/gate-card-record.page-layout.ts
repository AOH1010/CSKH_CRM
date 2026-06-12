import { PageLayoutTabLayoutMode, definePageLayout } from 'twenty-sdk/define';

import {
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
  JEGA_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default definePageLayout({
  universalIdentifier: JEGA_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS.gateCardRecord,
  name: 'Thẻ Gate chăm sóc',
  type: 'RECORD_PAGE',
  objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.gateCard,
  tabs: [
    {
      universalIdentifier: '680e26ef-d613-44ec-a4b2-f29528671f0b',
      title: 'Thông tin Gate',
      position: 0,
      icon: 'IconCards',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: 'c47e4b64-62c1-4e29-898d-7f3339a5707e',
          title: 'Thông tin Gate',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
          },
        },
      ],
    },
  ],
});
