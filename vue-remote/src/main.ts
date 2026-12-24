import { createApp } from 'vue'
import { createVuetify } from 'vuetify'
import { createPinia } from 'pinia'

import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

import 'vuetify/styles'
import './styles/remote.css'
import '../../src/styles/design-tokens.css'
import '@mdi/font/css/materialdesignicons.css'
import { portfolioThemes } from './styles/vuetify-theme'

import App from './App.vue'

const vuetify = createVuetify({
  components,
  directives,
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
  vuetify.theme.global.name.value = event.matches ? 'dark' : 'light'
}

colorScheme.addEventListener('change', updateColorScheme)

const app = createApp(App)

app.use(vuetify)

app.use(createPinia())

app.mount('#app')
