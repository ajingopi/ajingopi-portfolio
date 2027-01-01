import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { AngularProjectsRemoteHandle, Language } from 'angular_remote/projectsMount'

type MountAngularFn = (
  container: HTMLElement,
  initialLang?: Language,
) => Promise<AngularProjectsRemoteHandle>

describe('AngularProjectsPanel', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('mounts only when active, syncs language changes, and unmounts cleanly on deactivation', async () => {
    const setLanguageMock = vi.fn()
    const unmountMock = vi.fn()
    let resolveMount!: (handle: AngularProjectsRemoteHandle) => void

    const mountAngularProjectsRemoteMock = vi.fn<MountAngularFn>(
      () =>
        new Promise<AngularProjectsRemoteHandle>((resolve) => {
          resolveMount = resolve
        }),
    )

    vi.doMock('angular_remote/projectsMount', () => ({
      mountAngularProjectsRemote: mountAngularProjectsRemoteMock,
    }))

    const { default: AngularProjectsPanel } = await import('../components/AngularProjectsPanel')

    const { rerender } = render(<AngularProjectsPanel lang="DE" active={false} />)
    expect(mountAngularProjectsRemoteMock).not.toHaveBeenCalled()

    rerender(<AngularProjectsPanel lang="DE" active={true} />)
    expect(screen.getByText('Your content is being loaded...')).toBeInTheDocument()

    await waitFor(() => {
      expect(mountAngularProjectsRemoteMock).toHaveBeenCalledWith(expect.any(HTMLDivElement), 'DE')
    })

    resolveMount({
      setLanguage: setLanguageMock,
      unmount: unmountMock,
    })

    await waitFor(() => {
      expect(screen.queryByText('Your content is being loaded...')).not.toBeInTheDocument()
    })
    expect(setLanguageMock).toHaveBeenCalledWith('DE')

    rerender(<AngularProjectsPanel lang="EN" active={true} />)
    expect(setLanguageMock).toHaveBeenCalledWith('EN')

    rerender(<AngularProjectsPanel lang="EN" active={false} />)
    expect(unmountMock).toHaveBeenCalledTimes(1)
  })

  it('unmounts resolved handle immediately if unmounted while mounting is still in flight', async () => {
    const unmountMock = vi.fn()
    let resolveMount!: (handle: AngularProjectsRemoteHandle) => void

    const mountAngularProjectsRemoteMock = vi.fn<MountAngularFn>(
      () =>
        new Promise<AngularProjectsRemoteHandle>((resolve) => {
          resolveMount = resolve
        }),
    )

    vi.doMock('angular_remote/projectsMount', () => ({
      mountAngularProjectsRemote: mountAngularProjectsRemoteMock,
    }))

    const { default: AngularProjectsPanel } = await import('../components/AngularProjectsPanel')

    const { unmount } = render(<AngularProjectsPanel lang="EN" active={true} />)

    await waitFor(() => {
      expect(mountAngularProjectsRemoteMock).toHaveBeenCalledTimes(1)
    })

    unmount()

    resolveMount({
      setLanguage: vi.fn(),
      unmount: unmountMock,
    })

    await waitFor(() => {
      expect(unmountMock).toHaveBeenCalledTimes(1)
    })
  })

  it('renders an alert message on failure and recovers on Retry', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const setLanguageMock = vi.fn()
    const unmountMock = vi.fn()
    let shouldFail = true

    const mountAngularProjectsRemoteMock = vi.fn<MountAngularFn>(async () => {
      if (shouldFail) {
        throw new Error('Network error')
      }
      return {
        setLanguage: setLanguageMock,
        unmount: unmountMock,
      }
    })

    vi.doMock('angular_remote/projectsMount', () => ({
      mountAngularProjectsRemote: mountAngularProjectsRemoteMock,
    }))

    const { default: AngularProjectsPanel } = await import('../components/AngularProjectsPanel')
    const user = userEvent.setup()

    render(<AngularProjectsPanel lang="EN" active={true} />)

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Unable to load projects. Check the Angular remote server and try again.',
      )
    })
    expect(screen.queryByText('Your content is being loaded...')).not.toBeInTheDocument()
    expect(consoleErrorSpy).toHaveBeenCalled()

    shouldFail = false
    await user.click(screen.getByRole('button', { name: 'Retry' }))

    await waitFor(() => {
      expect(mountAngularProjectsRemoteMock).toHaveBeenCalledTimes(2)
    })
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(setLanguageMock).toHaveBeenCalledWith('EN')
  })
})
