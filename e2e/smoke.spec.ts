import { expect, test } from '@playwright/test'
import {
  attachErrorCollectors,
  expectNoHorizontalOverflow,
  setupExternalMocks,
} from './test-helpers'

test.describe('Portfolio Smoke & Micro-Frontend Loading', () => {
  test.beforeEach(async ({ page }) => {
    await setupExternalMocks(page)
  })

  test('loads the initial host shell with zero console or page errors', async ({ page }) => {
    const errors = attachErrorCollectors(page)

    await page.goto('/')

    await expect(page).toHaveTitle('Ajin Gopi - Frontend Architect')
    await expect(page.locator('html')).toHaveAttribute('lang', 'de')

    const header = page.getByRole('banner')
    await expect(header.getByRole('heading', { level: 1, name: 'Ajin Gopi' })).toBeVisible()
    await expect(header.getByText('Frontend-Architekt')).toBeVisible()

    const profileTab = page.getByRole('tab', { name: 'Profil' })
    await expect(profileTab).toBeVisible()
    await expect(profileTab).toHaveAttribute('aria-selected', 'true')
    await expect(page.getByRole('tab', { name: 'Rollen & Verantwortung' })).toBeVisible()
    await expect(page.getByRole('tab', { name: 'Projekte' })).toBeVisible()

    const sidebar = page.getByRole('complementary', { name: 'Personal information' })
    await expect(sidebar.getByText('Offen für neue Rollen')).toBeVisible()
    await expect(sidebar.getByRole('link', { name: 'Download CV (DE)' })).toBeVisible()

    await expect(page.getByRole('heading', { level: 3, name: 'Frameworks' })).toBeVisible()
    await expect(
      page.getByRole('heading', {
        level: 2,
        name: 'Technische Vielseitigkeit & Full-Stack-Kontext',
      }),
    ).toBeVisible()
    await expect(page.getByRole('heading', { level: 2, name: 'Kommunikation' })).toBeVisible()

    const footer = page.getByRole('contentinfo')
    await expect(footer.getByRole('link', { name: 'Quellcode auf GitHub ansehen' })).toBeVisible()

    errors.assertNoErrors()
  })

  test('loads real Vue and Angular micro-frontend remotes cleanly inside Shadow DOM', async ({
    page,
  }) => {
    const errors = attachErrorCollectors(page)

    await page.goto('/')

    // Load real Vue 3 + Vuetify remote
    await page.getByRole('tab', { name: 'Rollen & Verantwortung' }).click()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Führung & Architekturprozess' }),
    ).toBeVisible()
    await expect(
      page.getByRole('heading', { level: 3, name: 'Frontend-Architektur' }),
    ).toBeVisible()
    await expect(page.getByRole('heading', { level: 3, name: 'Führungsprofil' })).toBeVisible()
    await expect(page.getByText('10+ Jahre Erfahrung')).toBeVisible()

    // Load real Angular 22 + NgRx remote
    await page.getByRole('tab', { name: 'Projekte' }).click()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Ausgewählte Projekte & Fallstudien' }),
    ).toBeVisible()
    await expect(
      page.getByRole('heading', { level: 3, name: 'Portfolio', exact: true }),
    ).toBeVisible()
    await expect(
      page.getByRole('heading', { level: 3, name: 'Turtle, Vamana & Workwell Dashboards' }),
    ).toBeVisible()
    await expect(page.getByRole('heading', { level: 3, name: 'Sessionly' })).toBeVisible()
    await expect(page.getByRole('heading', { level: 3, name: 'Valency Retail ERP' })).toBeVisible()

    errors.assertNoErrors()
  })

  test('renders without horizontal overflow on Desktop (1280x720) across all tabs', async ({
    page,
  }) => {
    const errors = attachErrorCollectors(page)
    await page.setViewportSize({ width: 1280, height: 720 })

    await page.goto('/')

    await expect(page.getByRole('tablist', { name: 'Portfolio sections' })).toBeVisible()
    await expect(page.getByRole('button', { name: 'Menü öffnen' })).toBeHidden()
    await expectNoHorizontalOverflow(page)

    await page.getByRole('tab', { name: 'Rollen & Verantwortung' }).click()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Führung & Architekturprozess' }),
    ).toBeVisible()
    await expectNoHorizontalOverflow(page)

    await page.getByRole('tab', { name: 'Projekte' }).click()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Ausgewählte Projekte & Fallstudien' }),
    ).toBeVisible()
    await expectNoHorizontalOverflow(page)

    errors.assertNoErrors()
  })

  test('renders without horizontal overflow on Mobile (375x812) and supports drawer navigation', async ({
    page,
  }) => {
    const errors = attachErrorCollectors(page)
    await page.setViewportSize({ width: 375, height: 812 })

    await page.goto('/')

    await expect(page.getByRole('tablist', { name: 'Portfolio sections' })).toBeHidden()
    const openMenuButton = page.getByRole('button', { name: 'Menü öffnen' })
    await expect(openMenuButton).toBeVisible()
    await expectNoHorizontalOverflow(page)

    // Switch to Roles via mobile navigation drawer
    await openMenuButton.click()
    const mobileNav = page.getByRole('navigation', { name: 'Mobile sections' })
    await expect(mobileNav).toBeVisible()
    await mobileNav.getByRole('button', { name: 'Rollen & Verantwortung' }).click()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Führung & Architekturprozess' }),
    ).toBeVisible()
    await expectNoHorizontalOverflow(page)

    // Switch to Projects via mobile navigation drawer
    await openMenuButton.click()
    await mobileNav.getByRole('button', { name: 'Projekte' }).click()
    await expect(
      page.getByRole('heading', { level: 2, name: 'Ausgewählte Projekte & Fallstudien' }),
    ).toBeVisible()
    await expectNoHorizontalOverflow(page)

    errors.assertNoErrors()
  })
})
