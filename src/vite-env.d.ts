/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BASE_PATH?: string
  readonly VITE_VUE_REMOTE_ENTRY?: string
  readonly VITE_VUE_REMOTE_VERSION?: string
  readonly VITE_ANGULAR_REMOTE_ENTRY?: string
  readonly VITE_GA_MEASUREMENT_ID?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
