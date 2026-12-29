export type Language = 'EN' | 'DE'

export interface AngularProjectsRemoteHandle {
  setLanguage: (lang: Language) => void
  unmount: () => void
}

export async function mountAngularProjectsRemote(
  _container: HTMLElement,
  _initialLang?: Language,
): Promise<AngularProjectsRemoteHandle> {
  return {
    setLanguage: () => {},
    unmount: () => {},
  }
}
