import { fileURLToPath, URL } from 'node:url'

import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import vuetify from 'vite-plugin-vuetify'
import vueDevTools from 'vite-plugin-vue-devtools'
import { federation } from '@module-federation/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, fileURLToPath(new URL('.', import.meta.url)), 'VITE_')
  const isDevelopment = mode === 'development'

  return {
    base: env.VITE_BASE_PATH || (isDevelopment ? '/' : '/ajingopi-portfolio/vue-remote/'),
    plugins: [
      vue(),
      vuetify({
        autoImport: true,
        styles: 'none',
      }),
      ...(isDevelopment ? [vueDevTools()] : []),
      federation({
        name: 'vue_remote',
        filename: 'remoteEntry.js',
        exposes: {
          './RolesPanel': './src/federation/roles-panel.ts',
        },
        dts: {
          generateTypes: {
            compilerInstance: 'vue-tsc',
          },
        },
      }),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      port: 5174,
      strictPort: true,
      cors: true,
      origin: 'http://localhost:5174',
    },
    preview: {
      port: 5174,
      strictPort: true,
    },
  }
})
