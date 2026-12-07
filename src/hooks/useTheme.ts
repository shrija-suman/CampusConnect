import { useEffect, useState } from 'react'
import themes from '../entities/themes.json'
import type { Theme } from '../types'

export const THEMES = themes as Theme[]
const lum = (h: string) => {
  const n = parseInt(h.slice(1), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4) })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const onColor = (h: string) => (lum(h) > 0.4 ? '#1a1a1a' : '#ffffff')

export function useTheme() {
  const [key, setKey] = useState(() => { try { return localStorage.getItem('cc_theme') || THEMES[0].key } catch { return THEMES[0].key } })
  useEffect(() => {
    const t = THEMES.find(x => x.key === key) || THEMES[0]
    const s = document.documentElement.style
    ;(['bg', 'sf', 'tx', 'mu', 'bd', 'pr', 'sc'] as const).forEach(k => s.setProperty('--' + k, t[k]))
    s.setProperty('--onpr', onColor(t.pr)); s.setProperty('--onsc', onColor(t.sc))
    try { localStorage.setItem('cc_theme', t.key) } catch { /* ignore */ }
  }, [key])
  return { key, setKey }
}
