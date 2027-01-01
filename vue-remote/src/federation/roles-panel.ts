import { createApp, defineComponent, h, ref } from 'vue'
import { createVuetify } from 'vuetify'
import { VApp, VAvatar, VCard, VIcon, VMain } from 'vuetify/components'

import vuetifyStyles from 'vuetify/styles?inline'
import designTokens from '../../../src/styles/design-tokens.css?inline'
import remoteStyles from '../styles/remote.css?inline'
import mdiStyles from '../styles/mdi-subset.css?inline'
import mdiFontUrl from '@mdi/font/fonts/materialdesignicons-webfont.woff2?url'
import { portfolioThemes } from '../styles/vuetify-theme'

import RolesPanel from '../components/RolesPanel.vue'

type Language = 'EN' | 'DE'

const remoteMdiFontUrl = new URL(mdiFontUrl, import.meta.url).href
const themeStylesheetId = 'vue-remote-theme'

function createRemoteVuetify() {
  return createVuetify({
    components: {
      VApp,
      VAvatar,
      VCard,
      VIcon,
      VMain,
    },

    icons: {
      defaultSet: 'mdi',
    },

    theme: {
      defaultTheme: 'light',
      themes: portfolioThemes,
      stylesheetId: themeStylesheetId,
      scope: '.vue-remote-root',
    },
  })
}

export function mount(element: HTMLElement, initialLang: Language) {
  // 1. Create or reuse Shadow DOM and clear any previous mount state
  const shadowRoot = element.shadowRoot ?? element.attachShadow({ mode: 'open' })
  shadowRoot.replaceChildren()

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

  // 4. Inject subset MDI CSS and correct font asset URL
  const mdiStyle = document.createElement('style')
  const mdiFontStyle = document.createElement('style')

  mdiStyle.textContent = mdiStyles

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

  // 5. Create Vue mount point and a fresh Vuetify instance so remounts regenerate theme styles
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

  document.getElementById(themeStylesheetId)?.remove()

  const vuetify = createRemoteVuetify()
  const app = createApp(Root)

  app.use(vuetify)
  const colorScheme = window.matchMedia('(prefers-color-scheme: dark)')
  vuetify.theme.change(colorScheme.matches ? 'dark' : 'light')
  const updateColorScheme = (event: MediaQueryListEvent) => {
    vuetify.theme.change(event.matches ? 'dark' : 'light')
  }
  colorScheme.addEventListener('change', updateColorScheme)
  app.mount(mountPoint)

  // 6. Move Vuetify's runtime theme stylesheet from document.head into this Shadow DOM
  const themeStyle = document.getElementById(themeStylesheetId)

  if (themeStyle) {
    shadowRoot.appendChild(themeStyle)
  }

  return {
    update(nextLang: Language) {
      lang.value = nextLang
    },

    unmount() {
      app.unmount()
      colorScheme.removeEventListener('change', updateColorScheme)
      mdiFontStyle.remove()
      document.getElementById(themeStylesheetId)?.remove()
      shadowRoot.replaceChildren()
    },
  }
}
