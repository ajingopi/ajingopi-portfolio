import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

type VueMountFn = (
  element: HTMLElement,
  initialLang: 'EN' | 'DE',
) => {
  update: (nextLang: 'EN' | 'DE') => void
  unmount: () => void
}

describe('VueRolesPanel', () => {
  beforeEach(() => {
    vi.resetModules()
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('does not load vue_remote while inactive, then lazily mounts, updates lang, and unmounts', async () => {
    const updateMock = vi.fn()
    const unmountMock = vi.fn()
    const mountMock = vi.fn<VueMountFn>(() => ({
      update: updateMock,
      unmount: unmountMock,
    }))

    vi.doMock('vue_remote/RolesPanel', () => ({
      mount: mountMock,
    }))

    const { default: VueRolesPanel } = await import('../components/VueRolesPanel')

    const { rerender, unmount } = render(<VueRolesPanel lang="DE" active={false} />)
    expect(mountMock).not.toHaveBeenCalled()

    rerender(<VueRolesPanel lang="DE" active={true} />)

    await waitFor(() => {
      expect(mountMock).toHaveBeenCalledTimes(1)
    })
    expect(mountMock).toHaveBeenCalledWith(expect.any(HTMLDivElement), 'DE')
    expect(screen.queryByText('Your content is being loaded...')).not.toBeInTheDocument()

    rerender(<VueRolesPanel lang="EN" active={true} />)
    expect(updateMock).toHaveBeenCalledWith('EN')
    expect(mountMock).toHaveBeenCalledTimes(1)

    unmount()
    expect(unmountMock).toHaveBeenCalledTimes(1)
  })

  it('shows error state when remote mount fails and recovers on Retry', async () => {
    const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    const updateMock = vi.fn()
    const unmountMock = vi.fn()
    let shouldFail = true

    const mountMock = vi.fn<VueMountFn>(() => {
      if (shouldFail) {
        throw new Error('Remote load failed')
      }
      return {
        update: updateMock,
        unmount: unmountMock,
      }
    })

    vi.doMock('vue_remote/RolesPanel', () => ({
      mount: mountMock,
    }))

    const { default: VueRolesPanel } = await import('../components/VueRolesPanel')
    const user = userEvent.setup()

    render(<VueRolesPanel lang="EN" active={true} />)

    await waitFor(() => {
      expect(screen.getByText('Unable to load content.')).toBeInTheDocument()
    })
    expect(consoleErrorSpy).toHaveBeenCalled()

    shouldFail = false
    await user.click(screen.getByRole('button', { name: 'Retry' }))

    await waitFor(() => {
      expect(mountMock).toHaveBeenCalledTimes(2)
    })
    expect(screen.queryByText('Unable to load content.')).not.toBeInTheDocument()
  })
})
