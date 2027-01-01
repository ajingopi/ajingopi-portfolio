import { remoteLifecycleState, remoteTestState } from './remoteErrors'

export type Language = 'EN' | 'DE'

export interface AngularProjectsRemoteHandle {
  setLanguage: (lang: Language) => void
  unmount: () => void
}

export async function mountAngularProjectsRemote(
  container: HTMLElement,
  initialLang: Language = 'DE',
): Promise<AngularProjectsRemoteHandle> {
  if (remoteTestState.failAngularProjectsMount) {
    throw new Error('Simulated Angular remote mount failure')
  }

  remoteLifecycleState.angularMountCount += 1

  const root = document.createElement('section')
  root.dataset.testid = 'angular-remote-content'
  root.dataset.lang = initialLang
  root.textContent = `Angular Projects Remote (${initialLang})`
  container.appendChild(root)

  return {
    setLanguage: (lang: Language) => {
      remoteLifecycleState.angularSetLanguageCalls.push(lang)
      root.dataset.lang = lang
      root.textContent = `Angular Projects Remote (${lang})`
    },
    unmount: () => {
      remoteLifecycleState.angularUnmountCount += 1
      root.remove()
    },
  }
}
