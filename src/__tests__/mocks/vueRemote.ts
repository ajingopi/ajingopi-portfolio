export function mount(_element: HTMLElement, _initialLang: 'EN' | 'DE') {
  return {
    update: (_nextLang: 'EN' | 'DE') => {},
    unmount: () => {},
  }
}
