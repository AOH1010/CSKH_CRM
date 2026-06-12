import { PageLayoutTabLayoutMode, definePageLayout } from 'twenty-sdk/define';

import {
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
  JEGA_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default definePageLayout({
  universalIdentifier:
    JEGA_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS.usageSnapshotRecord,
  name: 'Usage Snapshot',
  type: 'RECORD_PAGE',
  objectUniversalIdentifier: JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.usageSnapshot,
  tabs: [
    {
      universalIdentifier: '5fde7650-347a-45cd-bb11-70891bc395ce',
      title: 'Dữ liệu active',
      position: 0,
      icon: 'IconActivity',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: '61933a87-5ad6-4e8e-8666-ec12e88272ae',
          title: 'Dữ liệu active',
          type: 'FIELDS',
          configuration: {
            configurationType: 'FIELDS',
          },
        },
      ],
    },
  ],
});
