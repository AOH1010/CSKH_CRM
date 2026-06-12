import {
  STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS,
  SystemPermissionFlag,
  defineApplicationRole,
} from 'twenty-sdk/define';

import {
  JEGA_DEFAULT_ROLE_UNIVERSAL_IDENTIFIER,
  JEGA_OBJECT_UNIVERSAL_IDENTIFIERS,
} from 'src/constants/universal-identifiers';

const writableObjectPermission = (objectUniversalIdentifier: string) => ({
  objectUniversalIdentifier,
  canReadObjectRecords: true,
  canUpdateObjectRecords: true,
  canSoftDeleteObjectRecords: false,
  canDestroyObjectRecords: false,
});

export default defineApplicationRole({
  universalIdentifier: JEGA_DEFAULT_ROLE_UNIVERSAL_IDENTIFIER,
  label: 'CRM CSKH JEGA function role',
  description:
    'Reads and updates Company, Task and JEGA CSKH records for Google Sheet sync routes.',
  canReadAllObjectRecords: false,
  canUpdateAllObjectRecords: false,
  canSoftDeleteAllObjectRecords: false,
  canDestroyAllObjectRecords: false,
  canUpdateAllSettings: false,
  canBeAssignedToAgents: false,
  canBeAssignedToUsers: false,
  canBeAssignedToApiKeys: false,
  objectPermissions: [
    writableObjectPermission(
      STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.company.universalIdentifier,
    ),
    writableObjectPermission(
      STANDARD_OBJECT_UNIVERSAL_IDENTIFIERS.task.universalIdentifier,
    ),
    writableObjectPermission(JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.gateCard),
    writableObjectPermission(JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.supportRequest),
    writableObjectPermission(JEGA_OBJECT_UNIVERSAL_IDENTIFIERS.usageSnapshot),
  ],
  fieldPermissions: [],
  permissionFlagUniversalIdentifiers: [
    SystemPermissionFlag.APPLICATIONS,
    SystemPermissionFlag.WORKFLOWS,
  ],
});
