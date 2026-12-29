import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'

import RolesPanel from '../components/RolesPanel.vue'
import { portfolioThemes } from '../styles/vuetify-theme'

function mountRolesPanel(lang: 'EN' | 'DE') {
  const vuetify = createVuetify({
    components,
    directives,
    theme: {
      defaultTheme: 'light',
      themes: portfolioThemes,
    },
  })

  return mount(RolesPanel, {
    props: { lang },
    global: {
      plugins: [vuetify],
    },
  })
}

describe('RolesPanel', () => {
  it('renders English leadership pillars, tool chips, and profile summary', () => {
    const wrapper = mountRolesPanel('EN')

    expect(wrapper.find('h2').text()).toBe('Leadership & Architectural Process')
    expect(wrapper.findAll('h3').map((heading) => heading.text())).toEqual([
      'Frontend Architecture',
      'Team Mentorship',
      'Quality Governance',
      'QA-Centric Development',
      'Strategic Delivery',
      'Stakeholder Synergy',
      'Leadership Profile',
    ])
    expect(wrapper.findAll('.role-card-index').map((el) => el.text())).toEqual([
      '01',
      '02',
      '03',
      '04',
      '05',
      '06',
    ])
    expect(wrapper.findAll('.role-chip').length).toBeGreaterThanOrEqual(18)
    expect(wrapper.findAll('.profile-list li')).toHaveLength(5)
    expect(wrapper.text()).toContain('Key Focus')
    expect(wrapper.text()).toContain('10+ Years Experience')
    expect(wrapper.text()).toContain('Strategic Frontend Architect')
  })

  it('renders German leadership pillars and profile summary', () => {
    const wrapper = mountRolesPanel('DE')

    expect(wrapper.find('h2').text()).toBe('Führung & Architekturprozess')
    expect(wrapper.findAll('h3').map((heading) => heading.text())).toEqual([
      'Frontend-Architektur',
      'Team-Mentoring',
      'Qualitätssteuerung',
      'QA-zentrierte Entwicklung',
      'Strategische Lieferung',
      'Stakeholder-Synergie',
      'Führungsprofil',
    ])
    expect(wrapper.findAll('.profile-list li')).toHaveLength(5)
    expect(wrapper.text()).toContain('Schwerpunkte')
    expect(wrapper.text()).toContain('10+ Jahre Erfahrung')
    expect(wrapper.text()).toContain('Strategischer Frontend-Architekt')
  })

  it('reactively updates content when lang prop changes', async () => {
    const wrapper = mountRolesPanel('DE')

    expect(wrapper.find('h2').text()).toBe('Führung & Architekturprozess')

    await wrapper.setProps({ lang: 'EN' })
    expect(wrapper.find('h2').text()).toBe('Leadership & Architectural Process')

    await wrapper.setProps({ lang: 'DE' })
    expect(wrapper.find('h2').text()).toBe('Führung & Architekturprozess')
  })
})
