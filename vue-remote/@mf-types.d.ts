
    export type RemoteKeys = 'REMOTE_ALIAS_IDENTIFIER/RolesPanel';
    type PackageType<T> = T extends 'REMOTE_ALIAS_IDENTIFIER/RolesPanel' ? typeof import('REMOTE_ALIAS_IDENTIFIER/RolesPanel') :any;