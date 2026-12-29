import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import type { AngularProjectsRemoteHandle, Language } from 'angular_remote/projectsMount'

const { mountAngularProjectsRemoteMock } = vi.hoisted(() => ({
  mountAngularProjectsRemoteMock:
    vi.fn<
      (container: HTMLElement, initialLang?: Language) => Promise<AngularProjectsRemoteHandle>
    >(),
}))

vi.mock('angular_remote/projectsMount', () => ({
  mountAngularProjectsRemote: mountAngularProjectsRemoteMock,
}))

import AngularProjectsPanel from '../components/AngularProjectsPanel'

describe('AngularProjectsPanel', () => {
  beforeEach(() => {
    mountAngularProjectsRemoteMock.mockReset()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('mounts only when active, syncs language changes, and unmounts cleanly on deactivation', async () => {
    const setLanguageMock = vi.fn()
    const unmountMock = vi.fn()
    let resolveMount!: (handle: AngularProjectsRemoteHandle) => void

    mountAngularProjectsRemoteMock.mockImplementation(
      () =>
        new Promise<AngularProjectsRemoteHandle>((resolve) => {
          resolveMount = resolve
        }),
    )

    const { rerender } = render(<AngularProjectsPanel lang="DE" active={false} />)
    expect(mountAngularProjectsRemoteMock).not.toHaveBeenCalled()

    rerender(<AngularProjectsPanel lang="DE" active={true} />)
    expect(screen.getByText('Your content is being loaded...')).toBeInTheDocument()
    expect(mountAngularProjectsRemoteMock).toHaveBeenCalledWith(expect.any(HTMLDivElement), 'DE')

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

    mountAngularProjectsRemoteMock.mockImplementation(
      () =>
        new Promise<AngularProjectsRemoteHandle>((resolve) => {
          resolveMount = resolve
        }),
    )

    const { unmount } = render(<AngularProjectsPanel lang="EN" active={true} />)
    unmount()

    resolveMount({
      setLanguage: vi.fn(),
      unmount: unmountMock,
    })

    await waitFor(() => {
      expect(unmountMock).toHaveBeenCalledTimes(1)
    })
  })

  it('renders an alert message when Angular remote fails to mount', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    mountAngularProjectsRemoteMock.mockRejectedValueOnce(new Error('Network error'))

    render(<AngularProjectsPanel lang="EN" active={true} />)

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'Unable to load projects. Check the Angular remote server and try again.',
      )
    })
    expect(screen.queryByText('Your content is being loaded...')).not.toBeInTheDocument()
    expect(consoleErrorSpy).toHaveBeenCalled()
  })
})
