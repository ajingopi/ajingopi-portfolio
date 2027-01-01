import { afterEach, beforeEach, vi } from 'vitest'
import { resetRemoteTestState } from '../mocks/remoteErrors'

type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void
  dataLayer?: unknown[]
}

beforeEach(() => {
  resetRemoteTestState()

  if (typeof window !== 'undefined') {
    window.history.pushState({}, '', '/')
    window.localStorage.clear()

    const analyticsWindow = window as AnalyticsWindow
    analyticsWindow.dataLayer = []
    delete analyticsWindow.gtag

    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 0,
    })
  }
})

afterEach(() => {
  resetRemoteTestState()
  vi.restoreAllMocks()
  vi.clearAllMocks()

  if (typeof window !== 'undefined') {
    const analyticsWindow = window as AnalyticsWindow
    analyticsWindow.dataLayer = []
    delete analyticsWindow.gtag
  }
})
