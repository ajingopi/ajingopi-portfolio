import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { portfolioThemes } from '../styles/vuetify-theme'

const designTokensPath = resolve(process.cwd(), '../src/styles/design-tokens.css')
const remoteCssPath = resolve(process.cwd(), 'src/styles/remote.css')
const rolesPanelPath = resolve(process.cwd(), 'src/components/RolesPanel.vue')
const mdiSubsetPath = resolve(process.cwd(), 'src/styles/mdi-subset.css')

function parseTokenBlock(css: string) {
  const tokens: Record<string, string> = {}
  const matches = css.matchAll(/(--ds-[a-z-]+):\s*([^;]+);/g)
  for (const match of matches) {
    const name = match[1]
    const value = match[2]
    if (name && value) {
      tokens[name] = value.trim().toLowerCase()
    }
  }
  return tokens
}

describe('vuetify-theme alignment with shared design tokens', () => {
  const designTokensCss = readFileSync(designTokensPath, 'utf8')
  const [lightCss = '', darkCss = ''] = designTokensCss.split('@media (prefers-color-scheme: dark)')
  const lightTokens = parseTokenBlock(lightCss)
  const darkTokens = parseTokenBlock(darkCss)

  it('keeps light Vuetify theme colors aligned with design-tokens.css', () => {
    expect(portfolioThemes.light.dark).toBe(false)
    expect(portfolioThemes.light.colors.primary).toBe(lightTokens['--ds-color-primary'])
    expect(portfolioThemes.light.colors.secondary).toBe(lightTokens['--ds-color-text-muted'])
    expect(portfolioThemes.light.colors.background).toBe(lightTokens['--ds-color-surface'])
    expect(portfolioThemes.light.colors.surface).toBe(lightTokens['--ds-color-surface-raised'])
    expect(portfolioThemes.light.colors['on-background']).toBe(lightTokens['--ds-color-text'])
    expect(portfolioThemes.light.colors['on-surface']).toBe(lightTokens['--ds-color-text'])
  })

  it('keeps dark Vuetify theme colors aligned with design-tokens.css', () => {
    expect(portfolioThemes.dark.dark).toBe(true)
    expect(portfolioThemes.dark.colors.primary).toBe(darkTokens['--ds-color-primary'])
    expect(portfolioThemes.dark.colors.secondary).toBe(darkTokens['--ds-color-text-muted'])
    expect(portfolioThemes.dark.colors.background).toBe(darkTokens['--ds-color-surface'])
    expect(portfolioThemes.dark.colors.surface).toBe(darkTokens['--ds-color-surface-raised'])
    expect(portfolioThemes.dark.colors['on-background']).toBe(darkTokens['--ds-color-text'])
    expect(portfolioThemes.dark.colors['on-surface']).toBe(darkTokens['--ds-color-text'])
  })

  it('defines and consumes shared typography and spacing tokens across host and Vue remote', () => {
    const requiredTokens = [
      '--ds-text-brand',
      '--ds-text-title',
      '--ds-text-subtitle',
      '--ds-text-card-title',
      '--ds-text-body-sm',
      '--ds-text-meta',
      '--ds-text-overline',
      '--ds-space-title-desc',
      '--ds-space-header-body',
      '--ds-space-section',
      '--ds-space-card-gap',
      '--ds-space-card-pad',
      '--ds-space-card-content',
      '--ds-radius-card',
    ]

    for (const token of requiredTokens) {
      expect(lightTokens[token]).toBeTruthy()
    }

    const remoteCss = readFileSync(remoteCssPath, 'utf8')
    expect(remoteCss).toContain('var(--ds-text-title)')
    expect(remoteCss).toContain('var(--ds-text-subtitle)')
    expect(remoteCss).toContain('var(--ds-text-card-title)')
    expect(remoteCss).toContain('var(--ds-text-body-sm)')
    expect(remoteCss).toContain('var(--ds-text-meta)')
    expect(remoteCss).toContain('var(--ds-space-title-desc)')
    expect(remoteCss).toContain('var(--ds-space-header-body)')
    expect(remoteCss).toContain('var(--ds-space-section)')
    expect(remoteCss).toContain('var(--ds-space-card-gap)')
    expect(remoteCss).toContain('var(--ds-space-card-pad)')
    expect(remoteCss).toContain('var(--ds-space-card-content)')
  })

  it('includes every mdi-* icon used by RolesPanel.vue in mdi-subset.css', () => {
    const rolesPanelSource = readFileSync(rolesPanelPath, 'utf8')
    const mdiSubsetCss = readFileSync(mdiSubsetPath, 'utf8')
    const usedIcons = new Set(rolesPanelSource.match(/mdi-[a-z0-9-]+/g) ?? [])

    expect(usedIcons.size).toBeGreaterThan(0)
    for (const icon of usedIcons) {
      expect(mdiSubsetCss).toContain(`.${icon}::before`)
    }
  })
})
