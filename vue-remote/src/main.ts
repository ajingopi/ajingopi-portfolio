import { createApp } from 'vue'
import { createVuetify } from 'vuetify'
import { createPinia } from 'pinia'
import { VApp, VAvatar, VBtn, VCard, VIcon, VMain } from 'vuetify/components'

import 'vuetify/styles'
import './styles/remote.css'
import '../../src/styles/design-tokens.css'
import '@mdi/font/css/materialdesignicons.css'
import { portfolioThemes } from './styles/vuetify-theme'

import App from './App.vue'

const vuetify = createVuetify({
  components: {
    VApp,
    VAvatar,
    VBtn,
    VCard,
    VIcon,
    VMain,
  },
  theme: {
    defaultTheme: window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
    themes: portfolioThemes,
  },
  icons: {
    defaultSet: 'mdi',
  },
})

const colorScheme = window.matchMedia('(prefers-color-scheme: dark)')
const updateColorScheme = (event: MediaQueryListEvent) => {
  vuetify.theme.change(event.matches ? 'dark' : 'light')
}

colorScheme.addEventListener('change', updateColorScheme)

const app = createApp(App)

app.use(vuetify)

app.use(createPinia())

app.mount('#app')
