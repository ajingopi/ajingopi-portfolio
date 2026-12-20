
    export type RemoteKeys = 'vue_remote/RolesPanel';
    type PackageType<T> = T extends 'vue_remote/RolesPanel' ? typeof import('vue_remote/RolesPanel') :any;