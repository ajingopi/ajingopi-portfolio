import { remoteLifecycleState, remoteTestState } from './remoteErrors'

export function mount(element: HTMLElement, initialLang: 'EN' | 'DE') {
  if (remoteTestState.failVueRolesPanel) {
    throw new Error('Simulated Vue remote mount failure')
  }

  remoteLifecycleState.vueMountCount += 1

  const root = document.createElement('section')
  root.dataset.testid = 'vue-remote-content'
  root.dataset.lang = initialLang
  root.textContent = `Vue Roles Remote (${initialLang})`
  element.replaceChildren(root)

  return {
    update: (nextLang: 'EN' | 'DE') => {
      remoteLifecycleState.vueUpdateCalls.push(nextLang)
      root.dataset.lang = nextLang
      root.textContent = `Vue Roles Remote (${nextLang})`
    },
    unmount: () => {
      remoteLifecycleState.vueUnmountCount += 1
      root.remove()
    },
  }
}
