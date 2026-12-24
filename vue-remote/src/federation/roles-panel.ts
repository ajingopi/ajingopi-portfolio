import { createApp, defineComponent, h, ref } from 'vue'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

import { VApp, VMain } from 'vuetify/components'

import vuetifyStyles from 'vuetify/styles?inline'
import designTokens from '../../../src/styles/design-tokens.css?inline'
import remoteStyles from '../styles/remote.css?inline'
import mdiStyles from '@mdi/font/css/materialdesignicons.css?inline'
import mdiFontUrl from '@mdi/font/fonts/materialdesignicons-webfont.woff2?url'
import { portfolioThemes } from '../styles/vuetify-theme'

import RolesPanel from '../components/RolesPanel.vue'

type Language = 'EN' | 'DE'

const remoteMdiFontUrl = new URL(mdiFontUrl, import.meta.url).href

const vuetify = createVuetify({
  components,
  directives,

  icons: {
    defaultSet: 'mdi',
  },

  theme: {
    defaultTheme: 'light',
    themes: portfolioThemes,
    stylesheetId: 'vue-remote-theme',
    scope: '.vue-remote-root',
  },
})

export function mount(element: HTMLElement, initialLang: Language) {
  // 1. Create Shadow DOM
  const shadowRoot = element.shadowRoot ?? element.attachShadow({ mode: 'open' })

  // 2. Reset inherited host styles
  const isolationStyle = document.createElement('style')

  isolationStyle.textContent = `
    :host {
      all: initial;
      display: block;
      font-family: var(--ds-font-sans);
      color: var(--ds-color-text);
      line-height: var(--ds-line-height-body);
      color-scheme: light dark;
    }

    .vue-remote-root {
      display: block;
      font-family: var(--ds-font-sans);
    }
  `

  shadowRoot.appendChild(isolationStyle)

  // 3. Inject Vuetify base and component styles
  const vuetifyStyle = document.createElement('style')
  vuetifyStyle.textContent = `${designTokens}\n${vuetifyStyles}\n${remoteStyles}`

  shadowRoot.appendChild(vuetifyStyle)

  // 4. Inject MDI CSS and correct font asset URL
  const mdiStyle = document.createElement('style')
  const mdiFontStyle = document.createElement('style')

  mdiStyle.textContent = mdiStyles.replace(/@font-face\s*\{[^}]*\}/, '')

  mdiFontStyle.textContent = `
    @font-face {
        font-family: "Material Design Icons";
        src: url("${remoteMdiFontUrl}") format("woff2");
        font-weight: normal;
        font-style: normal;
        font-display: swap;
    }
  `

  shadowRoot.appendChild(mdiStyle)
  document.head.appendChild(mdiFontStyle)

  // 5. Create Vue mount point
  const mountPoint = document.createElement('div')
  mountPoint.className = 'vue-remote-root'

  shadowRoot.appendChild(mountPoint)

  const lang = ref<Language>(initialLang)

  const Root = defineComponent({
    setup() {
      return () =>
        h(VApp, () =>
          h(VMain, () =>
            h(RolesPanel, {
              lang: lang.value,
            }),
          ),
        )
    },
  })

  const app = createApp(Root)

  app.use(vuetify)
  const colorScheme = window.matchMedia('(prefers-color-scheme: dark)')
  vuetify.theme.global.name.value = colorScheme.matches ? 'dark' : 'light'
  const updateColorScheme = (event: MediaQueryListEvent) => {
    vuetify.theme.global.name.value = event.matches ? 'dark' : 'light'
  }
  colorScheme.addEventListener('change', updateColorScheme)
  app.mount(mountPoint)

  // 6. Move Vuetify's runtime theme stylesheet
  // from document.head into this Shadow DOM.
  const themeStyle = document.getElementById('vue-remote-theme')

  if (themeStyle) {
    shadowRoot.appendChild(themeStyle)
  } else {
    console.warn('Vuetify theme stylesheet was not found.')
  }

  return {
    update(nextLang: Language) {
      lang.value = nextLang
    },

    unmount() {
      app.unmount()
      colorScheme.removeEventListener('change', updateColorScheme)
      mdiFontStyle.remove()
      shadowRoot.innerHTML = ''
    },
  }
}
