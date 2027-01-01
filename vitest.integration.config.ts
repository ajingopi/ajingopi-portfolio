import { configDefaults, defineConfig } from 'vitest/config'
import baseConfig from './vitest.config'

export default defineConfig({
  ...baseConfig,
  test: {
    ...baseConfig.test,
    name: 'integration',
    include: ['src/**/*.integration.test.{ts,tsx}'],
    exclude: [...configDefaults.exclude],
    setupFiles: ['./src/__tests__/setup.ts', './src/__tests__/integration/integration.setup.ts'],
  },
})
