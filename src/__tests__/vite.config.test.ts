// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { federationMock, loadEnvMock } = vi.hoisted(() => ({
  federationMock: vi.fn((options: unknown) => ({ name: 'mock-federation', options })),
  loadEnvMock: vi.fn<() => Record<string, string>>(() => ({})),
}))

vi.mock('@module-federation/vite', () => ({
  federation: federationMock,
}))

vi.mock('vite', async (importOriginal) => {
  const actual = await importOriginal<typeof import('vite')>()
  return {
    ...actual,
    loadEnv: loadEnvMock,
  }
})

import viteConfigFactory from '../../vite.config'

describe('host vite.config federation settings', () => {
  beforeEach(() => {
    federationMock.mockClear()
    loadEnvMock.mockReset()
    loadEnvMock.mockReturnValue({})
  })

  it('uses localhost defaults and root base path in development mode', () => {
    const config = viteConfigFactory({
      command: 'serve',
      mode: 'development',
      isSsrBuild: false,
      isPreview: false,
    })

    expect(config.base).toBe('/')
    expect(federationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'portfolio_host',
        remotes: expect.objectContaining({
          vue_remote: expect.objectContaining({
            entry: 'http://localhost:5174/remoteEntry.js',
          }),
          angular_remote: expect.objectContaining({
            entry: 'http://localhost:4201/remoteEntry.js',
          }),
        }),
        shared: expect.objectContaining({
          react: expect.objectContaining({ singleton: true }),
          'react-dom': expect.objectContaining({ singleton: true }),
        }),
      }),
    )
  })

  it('uses GitHub Pages/Vercel defaults in production mode and honors VITE_* overrides', () => {
    const prodConfig = viteConfigFactory({
      command: 'build',
      mode: 'production',
      isSsrBuild: false,
      isPreview: false,
    })

    expect(prodConfig.base).toBe('/ajingopi-portfolio/')
    expect(federationMock).toHaveBeenLastCalledWith(
      expect.objectContaining({
        remotes: expect.objectContaining({
          vue_remote: expect.objectContaining({
            entry: 'https://ajingopi.github.io/ajingopi-portfolio/vue-remote/remoteEntry.js',
          }),
          angular_remote: expect.objectContaining({
            entry: 'https://angular-remote-alpha.vercel.app/remoteEntry.js',
          }),
        }),
      }),
    )

    loadEnvMock.mockReturnValue({
      VITE_BASE_PATH: '/custom-base/',
      VITE_VUE_REMOTE_ENTRY: 'https://cdn.example.com/vue/remoteEntry.js',
      VITE_ANGULAR_REMOTE_ENTRY: 'https://cdn.example.com/ng/remoteEntry.js',
    })

    const customConfig = viteConfigFactory({
      command: 'build',
      mode: 'production',
      isSsrBuild: false,
      isPreview: false,
    })

    expect(customConfig.base).toBe('/custom-base/')
    expect(federationMock).toHaveBeenLastCalledWith(
      expect.objectContaining({
        remotes: expect.objectContaining({
          vue_remote: expect.objectContaining({
            entry: 'https://cdn.example.com/vue/remoteEntry.js',
          }),
          angular_remote: expect.objectContaining({
            entry: 'https://cdn.example.com/ng/remoteEntry.js',
          }),
        }),
      }),
    )
  })

  it('appends VITE_VUE_REMOTE_VERSION cache-buster only in non-development builds', () => {
    loadEnvMock.mockReturnValue({
      VITE_VUE_REMOTE_ENTRY: 'https://cdn.example.com/vue/remoteEntry.js',
      VITE_VUE_REMOTE_VERSION: 'abc123def456',
    })

    viteConfigFactory({
      command: 'build',
      mode: 'production',
      isSsrBuild: false,
      isPreview: false,
    })

    expect(federationMock).toHaveBeenLastCalledWith(
      expect.objectContaining({
        remotes: expect.objectContaining({
          vue_remote: expect.objectContaining({
            entry: 'https://cdn.example.com/vue/remoteEntry.js?v=abc123def456',
          }),
        }),
      }),
    )

    viteConfigFactory({
      command: 'serve',
      mode: 'development',
      isSsrBuild: false,
      isPreview: false,
    })

    expect(federationMock).toHaveBeenLastCalledWith(
      expect.objectContaining({
        remotes: expect.objectContaining({
          vue_remote: expect.objectContaining({
            entry: 'https://cdn.example.com/vue/remoteEntry.js',
          }),
        }),
      }),
    )
  })
})
