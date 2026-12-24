declare module 'vue_remote/RolesPanel' {
  export function mount(
    element: HTMLElement,
    initialLang: 'EN' | 'DE',
  ): {
    update: (nextLang: 'EN' | 'DE') => void
    unmount: () => void
  }
}

declare module 'angular_remote/projectsMount' {
  export type Language = 'EN' | 'DE'

  export interface AngularProjectsRemoteHandle {
    setLanguage: (lang: Language) => void
    unmount: () => void
  }

  export function mountAngularProjectsRemote(
    container: HTMLElement,
    initialLang?: Language,
  ): Promise<AngularProjectsRemoteHandle>
}
