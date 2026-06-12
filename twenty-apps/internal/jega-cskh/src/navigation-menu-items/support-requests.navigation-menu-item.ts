import {
  NavigationMenuItemType,
  defineNavigationMenuItem,
} from 'twenty-sdk/define';

import {
  JEGA_NAVIGATION_MENU_ITEM_UNIVERSAL_IDENTIFIERS,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

export default defineNavigationMenuItem({
  universalIdentifier:
    JEGA_NAVIGATION_MENU_ITEM_UNIVERSAL_IDENTIFIERS.supportRequests,
  position: 31,
  type: NavigationMenuItemType.OBJECT,
  targetObjectUniversalIdentifier:
    JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.supportRequest,
});
