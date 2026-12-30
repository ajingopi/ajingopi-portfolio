import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createVuetify } from 'vuetify'
import { VApp, VAvatar, VBtn, VCard, VIcon, VMain } from 'vuetify/components'

import App from '../App.vue'
import { portfolioThemes } from '../styles/vuetify-theme'

function mountApp() {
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
      defaultTheme: 'light',
      themes: portfolioThemes,
    },
  })

  return mount(App, {
    global: {
      plugins: [vuetify],
    },
  })
}

describe('App', () => {
  it('defaults to German and switches between English and German', async () => {
    const wrapper = mountApp()

    expect(wrapper.text()).toContain('Führung & Architekturprozess')

    const buttons = wrapper.findAll('button')
    const englishButton = buttons.find((button) => button.text().includes('English'))
    const deutschButton = buttons.find((button) => button.text().includes('Deutsch'))

    expect(englishButton).toBeDefined()
    expect(deutschButton).toBeDefined()

    await englishButton!.trigger('click')
    expect(wrapper.text()).toContain('Leadership & Architectural Process')

    await deutschButton!.trigger('click')
    expect(wrapper.text()).toContain('Führung & Architekturprozess')
  })
})
