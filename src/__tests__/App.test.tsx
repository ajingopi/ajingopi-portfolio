import { beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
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

  it('renders German default portfolio view, skills content, contact links, and sends initial pageview', () => {
    render(<App />)

    expect(screen.getByRole('heading', { level: 1, name: 'Ajin Gopi' })).toBeInTheDocument()
    expect(screen.getByText('Frontend-Architekt')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'ajingopi@gmail.com' })).toHaveAttribute(
      'href',
      'mailto:ajingopi@gmail.com',
    )
    expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
      'href',
      'https://linkedin.com/in/ajingopi',
    )
    expect(screen.getByRole('link', { name: 'Download CV (DE)' })).toBeInTheDocument()

    expect(screen.getByRole('tab', { name: 'Fähigkeiten' })).toHaveAttribute(
      'aria-selected',
      'true',
    )
    expect(screen.getByRole('heading', { name: 'Kern-Frameworks' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'UI & Design' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Ingenieurwesen' })).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText('TypeScript')).toBeInTheDocument()
    expect(screen.getByText('Technische Vielseitigkeit & Full-Stack-Kontext')).toBeInTheDocument()
    expect(screen.getByText('Kommunikation')).toBeInTheDocument()
    expect(screen.getByText(`© ${new Date().getFullYear()} Ajin Gopi`)).toBeInTheDocument()

    expect(screen.getByTestId('vue-roles-panel')).toHaveAttribute('data-active', 'false')
    expect(screen.getByTestId('angular-projects-panel')).toHaveAttribute('data-active', 'false')

    expect(gaSendMock).toHaveBeenCalledWith({
      hitType: 'pageview',
      page: window.location.pathname + window.location.search,
    })
  })

  it('toggles between DE and EN across host UI, CV download, remote panels, and analytics', async () => {
    const user = userEvent.setup()
    render(<App />)

    const toggleButton = screen.getByRole('button', { name: 'Toggle language' })
    expect(toggleButton).toHaveTextContent('DE')

    await user.click(toggleButton)

    expect(toggleButton).toHaveTextContent('EN')
    expect(screen.getByText('Frontend Architect')).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Skills' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Roles and Responsibilities' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Projects' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Core Frameworks' })).toBeInTheDocument()
    expect(screen.getByText('Technical Versatility & Full-Stack Context')).toBeInTheDocument()
    expect(screen.getByText('Communication')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Download CV (EN)' })).toBeInTheDocument()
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

    await user.click(toggleButton)
    expect(toggleButton).toHaveTextContent('DE')
    expect(screen.getByTestId('vue-roles-panel')).toHaveAttribute('data-lang', 'DE')
    expect(screen.getByTestId('angular-projects-panel')).toHaveAttribute('data-lang', 'DE')
  })

  it('switches tabs, activates remotes, tracks analytics once per change, and scrolls to top when scrolled', async () => {
    const user = userEvent.setup()
    render(<App />)

    const skillsTab = screen.getByRole('tab', { name: 'Fähigkeiten' })
    const rolesTab = screen.getByRole('tab', { name: 'Rollen & Verantwortung' })
    const projectsTab = screen.getByRole('tab', { name: 'Projekte' })

    // Clicking the already-active tab does not emit duplicate analytics
    await user.click(skillsTab)
    expect(gaEventMock).not.toHaveBeenCalled()

    Object.defineProperty(window, 'scrollY', {
      writable: true,
      configurable: true,
      value: 240,
    })

    await user.click(rolesTab)
    expect(rolesTab).toHaveAttribute('aria-selected', 'true')
    expect(screen.queryByRole('heading', { name: 'Kern-Frameworks' })).not.toBeInTheDocument()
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

  it('toggles mobile navigation menu state and closes menu on tab selection', async () => {
    const user = userEvent.setup()
    render(<App />)

    const menuButton = screen.getByRole('button', { name: 'Menü öffnen' })
    expect(menuButton).toHaveAttribute('aria-expanded', 'false')

    await user.click(menuButton)
    expect(screen.getByRole('button', { name: 'Menü schließen' })).toHaveAttribute(
      'aria-expanded',
      'true',
    )

    await user.click(screen.getByRole('tab', { name: 'Projekte' }))
    expect(screen.getByRole('button', { name: 'Menü öffnen' })).toHaveAttribute(
      'aria-expanded',
      'false',
    )
  })
})
