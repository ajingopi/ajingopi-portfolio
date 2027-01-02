import { readFileSync } from 'node:fs'
import path from 'node:path'
import { expect, type Page } from '@playwright/test'

export const VUE_REMOTE_ENTRY_PATTERN = /(?:\/vue-remote\/|:5174\/)remoteEntry\.js(?:\?.*)?$/
export const ANGULAR_REMOTE_ENTRY_PATTERN =
  /(?:\/angular-remote\/|angular-remote-alpha\.vercel\.app\/|:4201\/)remoteEntry\.js(?:\?.*)?$/

const mockFontPath = path.resolve(
  process.cwd(),
  'vue-remote/node_modules/@mdi/font/fonts/materialdesignicons-webfont.woff2',
)
const mockFontBuffer = readFileSync(mockFontPath)

export interface NetworkMocks {
  gaScriptRequests: string[]
  gaCollectRequests: string[]
  fontRequests: string[]
}

export async function setupExternalMocks(page: Page): Promise<NetworkMocks> {
  const gaScriptRequests: string[] = []
  const gaCollectRequests: string[] = []
  const fontRequests: string[] = []

  await page.route('https://www.googletagmanager.com/gtag/js**', async (route) => {
    gaScriptRequests.push(route.request().url())
    await route.fulfill({
      status: 200,
      contentType: 'application/javascript',
      body: '// Mocked gtag.js for deterministic E2E testing',
    })
  })

  await page.route(/^https:\/\/[^/]*google-analytics\.com\/.*/, async (route) => {
    gaCollectRequests.push(route.request().url())
    await route.fulfill({ status: 204, body: '' })
  })

  await page.route(/^https:\/\/[^/]*analytics\.google\.com\/.*/, async (route) => {
    gaCollectRequests.push(route.request().url())
    await route.fulfill({ status: 204, body: '' })
  })

  await page.route('https://fonts.googleapis.com/**', async (route) => {
    const url = route.request().url()
    fontRequests.push(url)

    if (url.includes('Material+Icons')) {
      await route.fulfill({
        status: 200,
        contentType: 'text/css',
        body: `@font-face {
  font-family: 'Material Icons';
  font-style: normal;
  font-weight: 400;
  src: url('https://fonts.gstatic.com/mock-material-icons.woff2') format('woff2');
}`,
      })
      return
    }

    await route.fulfill({
      status: 200,
      contentType: 'text/css',
      body: '',
    })
  })

  await page.route('https://fonts.gstatic.com/**', async (route) => {
    fontRequests.push(route.request().url())
    await route.fulfill({
      status: 200,
      contentType: 'font/woff2',
      body: mockFontBuffer,
    })
  })

  return { gaScriptRequests, gaCollectRequests, fontRequests }
}

export interface ErrorCollector {
  consoleErrors: string[]
  pageErrors: string[]
  assertNoErrors: () => void
}

export function attachErrorCollectors(page: Page): ErrorCollector {
  const consoleErrors: string[] = []
  const pageErrors: string[] = []

  page.on('console', (message) => {
    if (message.type() === 'error') {
      consoleErrors.push(message.text())
    }
  })

  page.on('pageerror', (error) => {
    pageErrors.push(error.message)
  })

  return {
    consoleErrors,
    pageErrors,
    assertNoErrors: () => {
      expect(pageErrors, `Unexpected uncaught page errors: ${pageErrors.join('; ')}`).toEqual([])
      expect(consoleErrors, `Unexpected console errors: ${consoleErrors.join('; ')}`).toEqual([])
    },
  }
}

export async function getDataLayerEntries(page: Page): Promise<unknown[][]> {
  return page.evaluate(() => {
    const analyticsWindow = window as Window & { dataLayer?: unknown[] }
    const entries = analyticsWindow.dataLayer ?? []
    return entries.map((entry) => {
      if (Array.isArray(entry)) {
        return entry
      }
      if (entry && typeof entry === 'object' && 'length' in entry) {
        return Array.from(entry as ArrayLike<unknown>)
      }
      return [entry]
    })
  })
}

export async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
    innerWidth: window.innerWidth,
  }))

  expect(
    metrics.scrollWidth,
    `Horizontal overflow detected: scrollWidth (${metrics.scrollWidth}) > innerWidth (${metrics.innerWidth})`,
  ).toBeLessThanOrEqual(metrics.innerWidth)
}
