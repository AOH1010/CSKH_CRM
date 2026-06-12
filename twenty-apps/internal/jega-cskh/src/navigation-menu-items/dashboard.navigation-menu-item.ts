import {
  NavigationMenuItemType,
  defineNavigationMenuItem,
} from 'twenty-sdk/define';

import {
  JEGA_NAVIGATION_MENU_ITEM_UNIVERSAL_IDENTIFIERS,
  JEGA_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier:
    JEGA_NAVIGATION_MENU_ITEM_UNIVERSAL_IDENTIFIERS.dashboard,
  name: 'Dashboard CSKH',
  icon: 'IconLayoutDashboard',
  position: 20,
  type: NavigationMenuItemType.PAGE_LAYOUT,
  pageLayoutUniversalIdentifier:
    JEGA_PAGE_LAYOUT_UNIVERSAL_IDENTIFIERS.dashboard,
});
