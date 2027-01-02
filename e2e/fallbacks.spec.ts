import { expect, test } from '@playwright/test'
import {
  ANGULAR_REMOTE_ENTRY_PATTERN,
  setupExternalMocks,
  VUE_REMOTE_ENTRY_PATTERN,
} from './test-helpers'

test.describe('Federated Remote Fallbacks', () => {
  test.beforeEach(async ({ page }) => {
    await setupExternalMocks(page)
  })

  test('renders fallback UI when Vue remoteEntry.js is blocked and recovers on Retry', async ({
    page,
  }) => {
    let blockVueRemote = true
    await page.route(VUE_REMOTE_ENTRY_PATTERN, async (route) => {
      if (blockVueRemote) {
        await route.abort('failed')
        return
      }
      await route.continue()
    })

    await page.goto('/')
    await page.getByRole('tab', { name: 'Rollen & Verantwortung' }).click()

    await expect(page.getByText('Unable to load content.')).toBeVisible()
    const retryButton = page.getByRole('button', { name: 'Retry' })
    await expect(retryButton).toBeVisible()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Führung & Architekturprozess' }),
    ).toBeHidden()

    // Unblock and verify Retry recovers the remote
    blockVueRemote = false
    await retryButton.click()

    await expect(
      page.getByRole('heading', { level: 2, name: 'Führung & Architekturprozess' }),
    ).toBeVisible()
    await expect(page.getByText('Unable to load content.')).toBeHidden()
  })

  test('renders fallback alert when Angular remoteEntry.js is blocked and recovers on Retry', async ({
    page,
  }) => {
    let blockAngularRemote = true
    await page.route(ANGULAR_REMOTE_ENTRY_PATTERN, async (route) => {
      if (blockAngularRemote) {
        await route.abort('failed')
        return
      }
      await route.continue()
    })

    await page.goto('/')
    await page.getByRole('tab', { name: 'Projekte' }).click()

    const alert = page.getByRole('alert')
    await expect(alert).toBeVisible()
    await expect(alert).toContainText(
      'Unable to load projects. Check the Angular remote server and try again.',
    )
    const retryButton = alert.getByRole('button', { name: 'Retry' })
    await expect(retryButton).toBeVisible()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Ausgewählte Projekte & Fallstudien' }),
    ).toBeHidden()

    // Unblock and verify Retry recovers the remote
    blockAngularRemote = false
    await retryButton.click()

    await expect(
      page.getByRole('heading', { level: 2, name: 'Ausgewählte Projekte & Fallstudien' }),
    ).toBeVisible()
    await expect(alert).toBeHidden()
  })
})
