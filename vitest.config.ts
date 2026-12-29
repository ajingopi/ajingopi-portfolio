import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      'vue_remote/RolesPanel': fileURLToPath(
        new URL('./src/__tests__/mocks/vueRemote.ts', import.meta.url),
      ),
      'angular_remote/projectsMount': fileURLToPath(
        new URL('./src/__tests__/mocks/angularRemote.ts', import.meta.url),
      ),
    },
  },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/__tests__/setup.ts'],
    include: ['src/**/*.test.{ts,tsx}'],
  },
})
