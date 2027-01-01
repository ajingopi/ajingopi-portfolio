import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

const { gaSendMock, gaEventMock } = vi.hoisted(() => ({
  gaSendMock: vi.fn(),
  gaEventMock: vi.fn(),
}))

vi.mock('react-ga4', () => ({
  default: {
    send: gaSendMock,
    event: gaEventMock,
  },
}))

vi.mock('../components/VueRolesPanel', () => ({
  default: ({ lang, active }: { lang: 'EN' | 'DE'; active: boolean }) => (
    <div data-testid="vue-roles-panel" data-lang={lang} data-active={String(active)} />
  ),
}))

vi.mock('../components/AngularProjectsPanel', () => ({
  default: ({ lang, active }: { lang: 'EN' | 'DE'; active: boolean }) => (
    <div data-testid="angular-projects-panel" data-lang={lang} data-active={String(active)} />
  ),
}))

import App from '../App'

describe('App', () => {
  beforeEach(() => {
    gaSendMock.mockReset()
    gaEventMock.mockReset()
    vi.mocked(window.scrollTo).mockReset()
    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 0,
    })
  })

  it('renders sticky top navigation with brand and Profile as first tab, plus non-sticky personal info and skills', () => {
    render(<App />)

    const header = screen.getByRole('banner')
    expect(header.className).toContain('sticky')
    expect(header.className).toContain('top-0')

    expect(within(header).getByRole('heading', { level: 1, name: 'Ajin Gopi' })).toBeInTheDocument()
    expect(within(header).getByText('Frontend-Architekt')).toBeInTheDocument()

    const tabs = screen.getAllByRole('tab')
    expect(tabs.map((tab) => tab.textContent)).toEqual([
      'Profil',
      'Rollen & Verantwortung',
      'Projekte',
    ])
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true')

    const profileSidebar = screen.getByRole('complementary', { name: 'Personal information' })
    expect(profileSidebar.className).not.toContain('sticky')
    expect(
      within(profileSidebar).getByRole('link', { name: 'ajingopi@gmail.com' }),
    ).toHaveAttribute('href', 'mailto:ajingopi@gmail.com')
    expect(within(profileSidebar).getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://linkedin.com/in/ajingopi',
    )
    expect(within(profileSidebar).getByText('+49-15510942932')).toBeInTheDocument()
    expect(
      within(profileSidebar).getByText('Eibenstockerstr. 8, 01309, Dresden'),
    ).toBeInTheDocument()
    expect(
      within(profileSidebar).getByRole('link', { name: 'Download CV (DE)' }),
    ).toBeInTheDocument()
    expect(within(profileSidebar).getByText('Offen für neue Rollen')).toBeInTheDocument()
    expect(
      within(profileSidebar).queryByText('Offen für Senior Frontend- & Fullstack-Rollen'),
    ).not.toBeInTheDocument()
    expect(within(profileSidebar).getByText('Senior Frontend Developer')).toBeInTheDocument()
    expect(
      within(profileSidebar).getByText('Senior Fullstack Developer (Frontend-Fokus)'),
    ).toBeInTheDocument()

    expect(screen.getByRole('heading', { name: 'Frameworks' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'UI & Design' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Ingenieurwesen' })).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
    expect(screen.getByText('Module Federation')).toBeInTheDocument()
    expect(screen.getByText('Vitest')).toBeInTheDocument()
    expect(screen.getByText('Testing Library')).toBeInTheDocument()
    expect(screen.getByText('Vuetify')).toBeInTheDocument()
    expect(screen.getByText('Angular Material')).toBeInTheDocument()
    expect(screen.getByText('Oxlint / Oxfmt')).toBeInTheDocument()
    expect(screen.getByText('GitHub Actions')).toBeInTheDocument()
    expect(screen.getByText('Technische Vielseitigkeit & Full-Stack-Kontext')).toBeInTheDocument()
    expect(document.querySelectorAll('img')).toHaveLength(2)
    expect(screen.getByRole('heading', { name: 'KI-gestützte Entwicklung' })).toBeInTheDocument()
    expect(screen.getByText('Seit 2023')).toBeInTheDocument()
    expect(screen.getByText('GitHub Copilot')).toBeInTheDocument()
    expect(screen.getByText('Cursor')).toBeInTheDocument()
    expect(screen.getByText('Kommunikation')).toBeInTheDocument()
    expect(screen.getByText('Gute Kenntnisse')).toBeInTheDocument()
    expect(screen.getByText(`© ${new Date().getFullYear()} Ajin Gopi`)).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Quellcode auf GitHub ansehen' })).toHaveAttribute(
      'href',
      'https://github.com/ajingopi/ajingopi-portfolio',
    )

    expect(screen.getByTestId('vue-roles-panel')).toHaveAttribute('data-active', 'false')
    expect(screen.getByTestId('angular-projects-panel')).toHaveAttribute('data-active', 'false')

    expect(gaSendMock).toHaveBeenCalledWith({
      hitType: 'pageview',
      page: window.location.pathname + window.location.search,
    })
  })

  it('toggles between DE and EN across top bar, Profile tab, CV download, remote panels, and analytics', async () => {
    const user = userEvent.setup()
    render(<App />)

    const languageGroup = screen.getByRole('group', { name: 'Language switcher' })
    const enButton = within(languageGroup).getByRole('button', { name: 'EN' })
    const deButton = within(languageGroup).getByRole('button', { name: 'DE' })
    expect(enButton).toHaveAttribute('aria-pressed', 'false')
    expect(deButton).toHaveAttribute('aria-pressed', 'true')

    // Clicking the already-active language does not emit duplicate analytics
    await user.click(deButton)
    expect(gaEventMock).not.toHaveBeenCalled()

    await user.click(enButton)

    expect(enButton).toHaveAttribute('aria-pressed', 'true')
    expect(deButton).toHaveAttribute('aria-pressed', 'false')
    expect(within(screen.getByRole('banner')).getByText('Frontend Architect')).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Profile' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Roles and Responsibilities' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Projects' })).toBeInTheDocument()
    expect(screen.getByText('Open to Opportunities')).toBeInTheDocument()
    expect(screen.getByText('Senior Fullstack Developer (Frontend Focus)')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Frameworks' })).toBeInTheDocument()
    expect(screen.getByText('Technical Versatility & Full-Stack Context')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'AI-Assisted Development' })).toBeInTheDocument()
    expect(screen.getByText('Since 2023')).toBeInTheDocument()
    expect(screen.getByText('Communication')).toBeInTheDocument()
    expect(screen.getByText('Fluent')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Download CV (EN)' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View source on GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/ajingopi/ajingopi-portfolio',
    )
    expect(screen.getByTestId('vue-roles-panel')).toHaveAttribute('data-lang', 'EN')
    expect(screen.getByTestId('angular-projects-panel')).toHaveAttribute('data-lang', 'EN')

    expect(gaEventMock).toHaveBeenCalledWith({
      category: 'UI',
      action: 'Language Toggle',
      label: 'EN',
    })

    await user.click(screen.getByRole('link', { name: 'Download CV (EN)' }))
    expect(gaEventMock).toHaveBeenCalledWith({
      category: 'CV',
      action: 'Download',
      label: 'CV EN',
    })

    await user.click(deButton)
    expect(enButton).toHaveAttribute('aria-pressed', 'false')
    expect(deButton).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByTestId('vue-roles-panel')).toHaveAttribute('data-lang', 'DE')
    expect(screen.getByTestId('angular-projects-panel')).toHaveAttribute('data-lang', 'DE')
  })

  it('switches tabs, activates remotes, tracks analytics once per change, and scrolls to top when scrolled', async () => {
    const user = userEvent.setup()
    render(<App />)

    const profileTab = screen.getByRole('tab', { name: 'Profil' })
    const rolesTab = screen.getByRole('tab', { name: 'Rollen & Verantwortung' })
    const projectsTab = screen.getByRole('tab', { name: 'Projekte' })

    // Clicking the already-active tab does not emit duplicate analytics
    await user.click(profileTab)
    expect(gaEventMock).not.toHaveBeenCalled()

    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 240,
    })

    await user.click(rolesTab)
    expect(rolesTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.queryByRole('heading', { name: 'Frameworks' })).not.toBeInTheDocument()
    expect(screen.getByTestId('vue-roles-panel')).toHaveAttribute('data-active', 'true')
    expect(screen.getByTestId('angular-projects-panel')).toHaveAttribute('data-active', 'false')
    expect(gaEventMock).toHaveBeenCalledWith({
      category: 'UI',
      action: 'Tab Switching',
      label: 'roles',
    })
    expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' })

    await user.click(projectsTab)
    expect(projectsTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByTestId('vue-roles-panel')).toHaveAttribute('data-active', 'false')
    expect(screen.getByTestId('angular-projects-panel')).toHaveAttribute('data-active', 'true')
    expect(gaEventMock).toHaveBeenCalledWith({
      category: 'UI',
      action: 'Tab Switching',
      label: 'projects',
    })
  })

  it('opens mobile overlay drawer from the left with smooth animation classes and closes via selection, backdrop, or Escape', async () => {
    const user = userEvent.setup()
    render(<App />)

    const menuButton = screen.getByRole('button', { name: 'Menü öffnen' })
    const drawer = document.getElementById('mobile-nav-drawer')
    expect(drawer).not.toBeNull()
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')
    expect(drawer).toHaveAttribute('aria-hidden', 'true')
    expect(drawer!.className).toContain('left-0')
    expect(drawer!.className).toContain('-translate-x-full')

    await user.click(menuButton)
    expect(menuButton).toHaveAttribute('aria-expanded', 'true')
    expect(drawer).toHaveAttribute('aria-hidden', 'false')
    expect(drawer!.className).toContain('translate-x-0')

    // Select Projects inside mobile drawer
    await user.click(within(drawer!).getByRole('button', { name: 'Projekte' }))
    expect(drawer).toHaveAttribute('aria-hidden', 'true')
    expect(drawer!.className).toContain('-translate-x-full')
    expect(screen.getByTestId('angular-projects-panel')).toHaveAttribute('data-active', 'true')

    // Reopen and close via backdrop click
    await user.click(menuButton)
    expect(drawer).toHaveAttribute('aria-hidden', 'false')
    await user.click(screen.getByTestId('mobile-nav-backdrop'))
    expect(drawer).toHaveAttribute('aria-hidden', 'true')

    // Reopen and close via Escape key
    await user.click(menuButton)
    expect(drawer).toHaveAttribute('aria-hidden', 'false')
    await user.keyboard('{Escape}')
    expect(drawer).toHaveAttribute('aria-hidden', 'true')
  })
})
