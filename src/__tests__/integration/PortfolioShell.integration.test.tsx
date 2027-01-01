import { describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '../../App'
import { remoteLifecycleState, remoteTestState } from '../mocks/remoteErrors'

type AnalyticsWindow = Window & {
  gtag?: (...args: unknown[]) => void
  dataLayer?: unknown[]
}

function getDataLayerEntries(): unknown[][] {
  const analyticsWindow = window as AnalyticsWindow
  return (analyticsWindow.dataLayer ?? []).map((entry) => Array.from(entry as ArrayLike<unknown>))
}

describe('Portfolio Host Integration', () => {
  it('switches language across UI labels, persists across tabs, and resets to default DE on fresh mount', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)

    const languageGroup = screen.getByRole('group', { name: 'Language switcher' })
    const enButton = within(languageGroup).getByRole('button', { name: 'EN' })
    const deButton = within(languageGroup).getByRole('button', { name: 'DE' })

    // Defaults to DE
    expect(document.documentElement.lang).toBe('de')
    expect(deButton).toHaveAttribute('aria-pressed', 'true')
    expect(enButton).toHaveAttribute('aria-pressed', 'false')
    expect(within(screen.getByRole('banner')).getByText('Frontend-Architekt')).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Profil' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Download CV (DE)' })).toBeInTheDocument()

    // Switch to EN and verify labels update across shell and profile content
    await user.click(enButton)
    expect(document.documentElement.lang).toBe('en')
    expect(enButton).toHaveAttribute('aria-pressed', 'true')
    expect(deButton).toHaveAttribute('aria-pressed', 'false')
    expect(within(screen.getByRole('banner')).getByText('Frontend Architect')).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Profile' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Roles and Responsibilities' })).toBeInTheDocument()
    expect(screen.getByRole('tab', { name: 'Projects' })).toBeInTheDocument()
    expect(screen.getByText('Technical Versatility & Full-Stack Context')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Download CV (EN)' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'View source on GitHub' })).toBeInTheDocument()

    // Persists across tab switches within the same mounted shell
    await user.click(screen.getByRole('tab', { name: 'Roles and Responsibilities' }))
    expect(await screen.findByTestId('vue-remote-content')).toHaveTextContent(
      'Vue Roles Remote (EN)',
    )
    await user.click(screen.getByRole('tab', { name: 'Profile' }))
    expect(enButton).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('link', { name: 'Download CV (EN)' })).toBeInTheDocument()

    // Resets to default DE on a fresh mount
    unmount()
    render(<App />)
    const freshLanguageGroup = screen.getByRole('group', { name: 'Language switcher' })
    expect(within(freshLanguageGroup).getByRole('button', { name: 'DE' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(within(screen.getByRole('banner')).getByText('Frontend-Architekt')).toBeInTheDocument()
  })

  it('mounts and unmounts Profile, Vue remote, and Angular remote cleanly on tab switching and host unmount', async () => {
    const user = userEvent.setup()
    const { unmount } = render(<App />)

    // Initial state: Profile mounted, neither remote mounted
    expect(document.getElementById('profile-panel')).not.toBeNull()
    expect(remoteLifecycleState.vueMountCount).toBe(0)
    expect(remoteLifecycleState.angularMountCount).toBe(0)

    // Switch to Roles tab -> Profile unmounts, Vue remote mounts
    await user.click(screen.getByRole('tab', { name: 'Rollen & Verantwortung' }))
    expect(document.getElementById('profile-panel')).toBeNull()
    const vueContent = await screen.findByTestId('vue-remote-content')
    expect(vueContent).toHaveTextContent('Vue Roles Remote (DE)')
    expect(remoteLifecycleState.vueMountCount).toBe(1)
    expect(remoteLifecycleState.angularMountCount).toBe(0)

    // Language switch syncs to mounted Vue remote
    const languageGroup = screen.getByRole('group', { name: 'Language switcher' })
    await user.click(within(languageGroup).getByRole('button', { name: 'EN' }))
    expect(vueContent).toHaveTextContent('Vue Roles Remote (EN)')
    expect(remoteLifecycleState.vueUpdateCalls).toContain('EN')

    // Switch to Projects tab -> Angular remote mounts with current EN language
    await user.click(screen.getByRole('tab', { name: 'Projects' }))
    const angularContent = await screen.findByTestId('angular-remote-content')
    expect(angularContent).toHaveTextContent('Angular Projects Remote (EN)')
    expect(remoteLifecycleState.angularMountCount).toBe(1)

    // Language switch syncs to mounted Angular remote
    await user.click(within(languageGroup).getByRole('button', { name: 'DE' }))
    expect(angularContent).toHaveTextContent('Angular Projects Remote (DE)')
    expect(remoteLifecycleState.angularSetLanguageCalls).toContain('DE')

    // Switch back to Profile -> Angular remote unmounts cleanly, Profile remounts
    await user.click(screen.getByRole('tab', { name: 'Profil' }))
    expect(document.getElementById('profile-panel')).not.toBeNull()
    expect(screen.queryByTestId('angular-remote-content')).not.toBeInTheDocument()
    expect(remoteLifecycleState.angularUnmountCount).toBe(1)

    // Unmounting host unmounts the Vue remote cleanly
    unmount()
    expect(remoteLifecycleState.vueUnmountCount).toBe(1)
  })

  it('triggers the expected CV download contract and fires gtag/dataLayer analytics on key actions', async () => {
    const user = userEvent.setup()
    const analyticsWindow = window as AnalyticsWindow
    const gtagSpy = vi.fn((...args: unknown[]) => {
      analyticsWindow.dataLayer?.push(args)
    })
    analyticsWindow.gtag = gtagSpy

    render(<App />)

    // Initial page_view fired on mount
    expect(gtagSpy).toHaveBeenCalledWith('event', 'page_view', { page_path: '/' })

    // DE CV download contract
    const deCvLink = screen.getByRole('link', { name: 'Download CV (DE)' })
    expect(deCvLink).toHaveAttribute('download')
    expect(deCvLink).toHaveAttribute('target', '_blank')
    expect(deCvLink).toHaveAttribute('rel', 'noopener noreferrer')
    expect(deCvLink.getAttribute('href')).toContain('Ajin_Gopi_CV_ATS_DE.pdf')
    await user.click(deCvLink)

    // Language toggle to EN + EN CV download contract
    const languageGroup = screen.getByRole('group', { name: 'Language switcher' })
    await user.click(within(languageGroup).getByRole('button', { name: 'EN' }))
    // Clicking already-active EN should not emit duplicate event
    const callsAfterEnSwitch = gtagSpy.mock.calls.length
    await user.click(within(languageGroup).getByRole('button', { name: 'EN' }))
    expect(gtagSpy.mock.calls.length).toBe(callsAfterEnSwitch)

    const enCvLink = screen.getByRole('link', { name: 'Download CV (EN)' })
    expect(enCvLink).toHaveAttribute('download')
    expect(enCvLink).toHaveAttribute('target', '_blank')
    expect(enCvLink).toHaveAttribute('rel', 'noopener noreferrer')
    expect(enCvLink.getAttribute('href')).toContain('Ajin_Gopi_CV_ATS.pdf')
    await user.click(enCvLink)

    // Tab switching analytics (and no duplicate event when clicking active tab)
    await user.click(screen.getByRole('tab', { name: 'Projects' }))
    await screen.findByTestId('angular-remote-content')
    const callsAfterProjectsTab = gtagSpy.mock.calls.length
    await user.click(screen.getByRole('tab', { name: 'Projects' }))
    expect(gtagSpy.mock.calls.length).toBe(callsAfterProjectsTab)

    // Footer GitHub link analytics
    await user.click(screen.getByRole('link', { name: 'View source on GitHub' }))

    const entries = getDataLayerEntries()
    expect(entries).toContainEqual(['event', 'page_view', { page_path: '/' }])
    expect(entries).toContainEqual([
      'event',
      'Download',
      expect.objectContaining({ event_category: 'CV', event_label: 'CV DE' }),
    ])
    expect(entries).toContainEqual([
      'event',
      'Language Toggle',
      expect.objectContaining({ event_category: 'UI', event_label: 'EN' }),
    ])
    expect(entries).toContainEqual([
      'event',
      'Download',
      expect.objectContaining({ event_category: 'CV', event_label: 'CV EN' }),
    ])
    expect(entries).toContainEqual([
      'event',
      'Tab Switching',
      expect.objectContaining({ event_category: 'UI', event_label: 'Projects' }),
    ])
    expect(entries).toContainEqual([
      'event',
      'GitHub Link',
      expect.objectContaining({ event_category: 'Footer', event_label: 'Ajingopi-Portfolio' }),
    ])
  })

  it('renders Vue remote error fallback on failure and remounts cleanly on Retry without console noise', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()
    remoteTestState.failVueRolesPanel = true

    render(<App />)

    await user.click(screen.getByRole('tab', { name: 'Rollen & Verantwortung' }))

    expect(await screen.findByText('Unable to load content.')).toBeInTheDocument()
    const retryButton = screen.getByRole('button', { name: 'Retry' })
    expect(screen.queryByTestId('vue-remote-content')).not.toBeInTheDocument()
    expect(consoleErrorSpy).toHaveBeenCalledWith('Vue Remote loading failed:', expect.any(Error))

    // Recover on Retry
    remoteTestState.failVueRolesPanel = false
    await user.click(retryButton)

    const vueContent = await screen.findByTestId('vue-remote-content')
    expect(vueContent).toHaveTextContent('Vue Roles Remote (DE)')
    expect(screen.queryByText('Unable to load content.')).not.toBeInTheDocument()
    expect(remoteLifecycleState.vueMountCount).toBe(1)
  })

  it('renders Angular remote error fallback on rejection and remounts cleanly on Retry', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const user = userEvent.setup()
    remoteTestState.failAngularProjectsMount = true

    render(<App />)

    await user.click(screen.getByRole('tab', { name: 'Projekte' }))

    const alert = await screen.findByRole('alert')
    expect(alert).toHaveTextContent(
      'Unable to load projects. Check the Angular remote server and try again.',
    )
    const retryButton = within(alert).getByRole('button', { name: 'Retry' })
    expect(screen.queryByTestId('angular-remote-content')).not.toBeInTheDocument()
    expect(consoleErrorSpy).toHaveBeenCalledWith(
      'Angular Remote loading failed:',
      expect.any(Error),
    )

    // Recover directly via Retry button
    remoteTestState.failAngularProjectsMount = false
    await user.click(retryButton)

    const angularContent = await screen.findByTestId('angular-remote-content')
    expect(angularContent).toHaveTextContent('Angular Projects Remote (DE)')
    await waitFor(() => {
      expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    })
    expect(remoteLifecycleState.angularMountCount).toBe(1)
  })
})
