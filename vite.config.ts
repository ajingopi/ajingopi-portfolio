import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { federation } from '@module-federation/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_')
  const isDevelopment = mode === 'development'

  return {
    base: env.VITE_BASE_PATH || (isDevelopment ? '/' : '/ajingopi-portfolio/'),
    plugins: [
      federation({
        name: 'portfolio_host',
        remotes: {
          vue_remote: {
            type: 'module',
            name: 'vue_remote',
            entry:
              env.VITE_VUE_REMOTE_ENTRY ||
              (isDevelopment
                ? 'http://localhost:5174/remoteEntry.js'
                : 'https://ajingopi.github.io/ajingopi-portfolio/vue-remote/remoteEntry.js'),
            entryGlobalName: 'vue_remote',
            shareScope: 'default',
          },
          angular_remote: {
            type: 'module',
            name: 'angular_remote',
            entry:
              env.VITE_ANGULAR_REMOTE_ENTRY ||
              (isDevelopment
                ? 'http://localhost:4201/remoteEntry.js'
                : 'https://angular-remote-alpha.vercel.app/remoteEntry.js'),
            entryGlobalName: 'angular_remote',
            shareScope: 'default',
          },
        },
        shared: {
          react: {
            singleton: true,
            requiredVersion: '^19.0.0',
          },
          'react-dom': {
            singleton: true,
            requiredVersion: '^19.0.0',
          },
        },
      }),
      react(),
      tailwindcss(),
    ],
    server: {
      port: 5173,
      strictPort: true,
      cors: true,
      origin: 'http://localhost:5173',
    },
    build: {
      target: 'chrome89',
    },
  }
})
