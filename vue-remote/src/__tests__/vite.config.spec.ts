// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { federationMock, loadEnvMock } = vi.hoisted(() => ({
  federationMock: vi.fn<(options: unknown) => { name: string; options: unknown }>(
    (options: unknown) => ({ name: 'mock-federation', options }),
  ),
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

import vueViteConfigFactory from '../../vite.config'

describe('vue-remote vite.config federation settings', () => {
  beforeEach(() => {
    federationMock.mockClear()
    loadEnvMock.mockReset()
    loadEnvMock.mockReturnValue({})
  })

  it('exposes ./RolesPanel and uses root base in development', () => {
    const config = vueViteConfigFactory({
      command: 'serve',
      mode: 'development',
      isSsrBuild: false,
      isPreview: false,
    })

    expect(config.base).toBe('/')
    expect(federationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'vue_remote',
        filename: 'remoteEntry.js',
        exposes: {
          './RolesPanel': './src/federation/roles-panel.ts',
        },
      }),
    )
  })

  it('uses GitHub Pages subpath in production and honors VITE_BASE_PATH override', () => {
    const prodConfig = vueViteConfigFactory({
      command: 'build',
      mode: 'production',
      isSsrBuild: false,
      isPreview: false,
    })
    expect(prodConfig.base).toBe('/ajingopi-portfolio/vue-remote/')
    const prodPluginNames = (prodConfig.plugins ?? [])
      .flat()
      .map((plugin) =>
        plugin && typeof plugin === 'object' && 'name' in plugin ? plugin.name : '',
      )
    expect(prodPluginNames.some((name) => name.includes('vue-devtools'))).toBe(false)

    loadEnvMock.mockReturnValue({
      VITE_BASE_PATH: '/preview/vue-remote/',
    })
    const customConfig = vueViteConfigFactory({
      command: 'build',
      mode: 'production',
      isSsrBuild: false,
      isPreview: false,
    })
    expect(customConfig.base).toBe('/preview/vue-remote/')
  })
})
