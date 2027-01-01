import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '../federation/roles-panel'

type MediaChangeListener = (event: MediaQueryListEvent) => void

function mockMatchMedia(initialMatches: boolean) {
  let matches = initialMatches
  const listeners = new Set<MediaChangeListener>()

  const mediaQueryList = {
    get matches() {
      return matches
    },
    media: '(prefers-color-scheme: dark)',
    onchange: null,
    addListener: vi.fn<() => void>(),
    removeListener: vi.fn<() => void>(),
    addEventListener: vi.fn<(event: string, listener: MediaChangeListener) => void>(
      (event: string, listener: MediaChangeListener) => {
        if (event === 'change') {
          listeners.add(listener)
        }
      },
    ),
    removeEventListener: vi.fn<(event: string, listener: MediaChangeListener) => void>(
      (event: string, listener: MediaChangeListener) => {
        if (event === 'change') {
          listeners.delete(listener)
        }
      },
    ),
    dispatchEvent: vi.fn<() => boolean>(() => false),
  }

  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: vi.fn<() => MediaQueryList>(() => mediaQueryList as unknown as MediaQueryList),
  })

  return {
    mediaQueryList,
    triggerChange(nextMatches: boolean) {
      matches = nextMatches
      for (const listener of listeners) {
        listener({ matches: nextMatches, media: mediaQueryList.media } as MediaQueryListEvent)
      }
    },
  }
}

describe('federation roles-panel mount', () => {
  let container: HTMLDivElement

  beforeEach(() => {
    container = document.createElement('div')
    document.body.appendChild(container)
  })

  afterEach(() => {
    container.remove()
    document.head.querySelectorAll('style').forEach((style) => style.remove())
  })

  it('mounts RolesPanel inside an isolated Shadow DOM and syncs language updates', async () => {
    mockMatchMedia(false)
    const headStylesBefore = document.head.querySelectorAll('style').length

    const handle = mount(container, 'DE')
    await nextTick()

    const shadowRoot = container.shadowRoot
    expect(shadowRoot).not.toBeNull()

    const styleContents = Array.from(shadowRoot!.querySelectorAll('style'))
      .map((style) => style.textContent ?? '')
      .join('\n')

    expect(styleContents).toContain(':host')
    expect(styleContents).toContain('all: initial')
    expect(styleContents).toContain('--ds-font-sans')
    expect(shadowRoot!.querySelector('.vue-remote-root')).not.toBeNull()
    expect(shadowRoot!.textContent).toContain('Führung & Architekturprozess')

    const headStylesAfterMount = document.head.querySelectorAll('style')
    expect(headStylesAfterMount.length).toBeGreaterThan(headStylesBefore)
    expect(
      Array.from(headStylesAfterMount).some((style) =>
        style.textContent?.includes('Material Design Icons'),
      ),
    ).toBe(true)

    handle.update('EN')
    await nextTick()
    expect(shadowRoot!.textContent).toContain('Leadership & Architectural Process')

    handle.unmount()
  })

  it('syncs dark/light theme via prefers-color-scheme and cleans up completely on unmount', async () => {
    const media = mockMatchMedia(true)

    const handle = mount(container, 'EN')
    await nextTick()

    const shadowRoot = container.shadowRoot!
    expect(shadowRoot.querySelector('.v-theme--dark')).not.toBeNull()
    expect(media.mediaQueryList.addEventListener).toHaveBeenCalledWith(
      'change',
      expect.any(Function),
    )

    media.triggerChange(false)
    await nextTick()
    expect(shadowRoot.querySelector('.v-theme--light')).not.toBeNull()

    handle.unmount()

    expect(media.mediaQueryList.removeEventListener).toHaveBeenCalledWith(
      'change',
      expect.any(Function),
    )
    expect(shadowRoot.innerHTML).toBe('')
    expect(
      Array.from(document.head.querySelectorAll('style')).some((style) =>
        style.textContent?.includes('Material Design Icons'),
      ),
    ).toBe(false)
  })

  it('regenerates the Vuetify theme stylesheet cleanly when remounted after unmount', async () => {
    const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {})
    mockMatchMedia(false)

    const firstHandle = mount(container, 'DE')
    await nextTick()
    expect(container.shadowRoot?.querySelector('#vue-remote-theme')).not.toBeNull()
    firstHandle.unmount()

    const secondHandle = mount(container, 'EN')
    await nextTick()
    expect(container.shadowRoot?.querySelector('#vue-remote-theme')).not.toBeNull()
    expect(container.shadowRoot?.textContent).toContain('Leadership & Architectural Process')
    expect(consoleWarnSpy).not.toHaveBeenCalled()

    secondHandle.unmount()
    consoleWarnSpy.mockRestore()
  })
})
