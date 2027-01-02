import { expect, test } from '@playwright/test'
import { attachErrorCollectors, getDataLayerEntries, setupExternalMocks } from './test-helpers'

test.describe('Core User Flows', () => {
  test('switches language between DE and EN across host and federated remotes', async ({
    page,
  }) => {
    await setupExternalMocks(page)
    const errors = attachErrorCollectors(page)

    await page.goto('/')

    const languageGroup = page.getByRole('group', { name: 'Language switcher' })
    const deButton = languageGroup.getByRole('button', { name: 'DE' })
    const enButton = languageGroup.getByRole('button', { name: 'EN' })

    // Verify default DE state
    await expect(deButton).toHaveAttribute('aria-pressed', 'true')
    await expect(enButton).toHaveAttribute('aria-pressed', 'false')
    await expect(page.getByRole('banner').getByText('Frontend-Architekt')).toBeVisible()

    // Switch to EN on Profile tab
    await enButton.click()
    await expect(enButton).toHaveAttribute('aria-pressed', 'true')
    await expect(deButton).toHaveAttribute('aria-pressed', 'false')
    await expect(page.locator('html')).toHaveAttribute('lang', 'en')
    await expect(page.getByRole('banner').getByText('Frontend Architect')).toBeVisible()
    await expect(
      page.getByRole('heading', {
        level: 2,
        name: 'Technical Versatility & Full-Stack Context',
      }),
    ).toBeVisible()
    await expect(page.getByRole('link', { name: 'Download CV (EN)' })).toBeVisible()

    // Vue remote mounts with active EN language and reacts to live DE toggle
    await page.getByRole('tab', { name: 'Roles and Responsibilities' }).click()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Leadership & Architectural Process' }),
    ).toBeVisible()

    await deButton.click()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Führung & Architekturprozess' }),
    ).toBeVisible()

    // Angular remote mounts with active DE language and reacts to live EN toggle
    await page.getByRole('tab', { name: 'Projekte' }).click()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Ausgewählte Projekte & Fallstudien' }),
    ).toBeVisible()

    await enButton.click()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Featured Projects & Case Studies' }),
    ).toBeVisible()

    errors.assertNoErrors()
  })

  test('switches cleanly across Profile, Roles, and Projects tabs', async ({ page }) => {
    await setupExternalMocks(page)
    const errors = attachErrorCollectors(page)

    await page.goto('/')

    const profileTab = page.getByRole('tab', { name: 'Profil' })
    const rolesTab = page.getByRole('tab', { name: 'Rollen & Verantwortung' })
    const projectsTab = page.getByRole('tab', { name: 'Projekte' })

    await expect(profileTab).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByRole('complementary', { name: 'Personal information' })).toBeVisible()

    await rolesTab.click()
    await expect(rolesTab).toHaveAttribute('aria-selected', 'true')
    await expect(profileTab).toHaveAttribute('aria-selected', 'false')
    await expect(page.getByRole('complementary', { name: 'Personal information' })).toBeHidden()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Führung & Architekturprozess' }),
    ).toBeVisible()

    await projectsTab.click()
    await expect(projectsTab).toHaveAttribute('aria-selected', 'true')
    await expect(rolesTab).toHaveAttribute('aria-selected', 'false')
    await expect(
      page.getByRole('heading', { level: 2, name: 'Ausgewählte Projekte & Fallstudien' }),
    ).toBeVisible()

    await profileTab.click()
    await expect(profileTab).toHaveAttribute('aria-selected', 'true')
    await expect(projectsTab).toHaveAttribute('aria-selected', 'false')
    await expect(page.getByRole('complementary', { name: 'Personal information' })).toBeVisible()

    errors.assertNoErrors()
  })

  test('triggers real PDF file downloads for both DE and EN CVs', async ({ page }) => {
    await setupExternalMocks(page)
    const errors = attachErrorCollectors(page)

    await page.goto('/')

    // Download DE CV
    const deDownloadPromise = page.waitForEvent('download')
    await page.getByRole('link', { name: 'Download CV (DE)' }).click()
    const deDownload = await deDownloadPromise
    expect(deDownload.suggestedFilename()).toMatch(/^Ajin_Gopi_CV_ATS_DE.*\.pdf$/i)
    expect(await deDownload.failure()).toBeNull()

    // Switch to EN and download EN CV
    await page
      .getByRole('group', { name: 'Language switcher' })
      .getByRole('button', { name: 'EN' })
      .click()
    const enDownloadPromise = page.waitForEvent('download')
    await page.getByRole('link', { name: 'Download CV (EN)' }).click()
    const enDownload = await enDownloadPromise
    expect(enDownload.suggestedFilename()).toMatch(/^Ajin_Gopi_CV_ATS(?!_DE).*\.pdf$/i)
    expect(await enDownload.failure()).toBeNull()

    errors.assertNoErrors()
  })

  test('intercepts Google Analytics non-intrusively and records key interaction events', async ({
    page,
  }) => {
    const mocks = await setupExternalMocks(page)
    const errors = attachErrorCollectors(page)

    await page.goto('/')

    // GA script request is intercepted locally without reaching Google servers
    await expect.poll(() => mocks.gaScriptRequests.length).toBeGreaterThan(0)
    expect(mocks.gaScriptRequests[0]).toContain('https://www.googletagmanager.com/gtag/js?id=')

    // Trigger tracked user interactions
    const languageGroup = page.getByRole('group', { name: 'Language switcher' })
    await languageGroup.getByRole('button', { name: 'EN' }).click()

    const downloadPromise = page.waitForEvent('download')
    await page.getByRole('link', { name: 'Download CV (EN)' }).click()
    await downloadPromise

    await page.getByRole('tab', { name: 'Roles and Responsibilities' }).click()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Leadership & Architectural Process' }),
    ).toBeVisible()

    await page.getByRole('tab', { name: 'Projects' }).click()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Featured Projects & Case Studies' }),
    ).toBeVisible()

    const dataLayer = await getDataLayerEntries(page)

    expect(dataLayer).toContainEqual(['event', 'page_view', { page_path: '/' }])
    expect(dataLayer).toContainEqual([
      'event',
      'Language Toggle',
      expect.objectContaining({ event_category: 'UI', event_label: 'EN' }),
    ])
    expect(dataLayer).toContainEqual([
      'event',
      'Download',
      expect.objectContaining({ event_category: 'CV', event_label: 'CV EN' }),
    ])
    expect(dataLayer).toContainEqual([
      'event',
      'Tab Switching',
      expect.objectContaining({ event_category: 'UI', event_label: 'Roles' }),
    ])
    expect(dataLayer).toContainEqual([
      'event',
      'Tab Switching',
      expect.objectContaining({ event_category: 'UI', event_label: 'Projects' }),
    ])

    errors.assertNoErrors()
  })
})
