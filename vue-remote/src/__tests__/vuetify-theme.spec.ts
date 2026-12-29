import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { portfolioThemes } from '../styles/vuetify-theme'

const designTokensPath = resolve(process.cwd(), '../src/styles/design-tokens.css')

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
})
