declare module 'vue_remote/RolesPanel' {
  export function mount(
    element: HTMLElement,
    initialLang: 'EN' | 'DE',
  ): {
    update: (nextLang: 'EN' | 'DE') => void
    unmount: () => void
  }
}
