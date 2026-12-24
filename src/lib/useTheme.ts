import { useEffect, useState } from 'react'
import { readSetting, saveSetting } from './storage'

type Theme = 'light' | 'dark'

const PAPER = '#FAF9F6'
const CHARCOAL = '#0C0E12'

const savedTheme = (): Theme | null => {
  const saved = readSetting('theme')
  return saved === 'light' || saved === 'dark' ? saved : null
}

/** Follows the system until the visitor uses the toggle; then it keeps their choice. */
export function useTheme() {
  const [choice, setChoice] = useState(savedTheme)
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia('(prefers-color-scheme: dark)').matches,
  )

  useEffect(() => {
    const query = window.matchMedia('(prefers-color-scheme: dark)')
    const update = () => setSystemDark(query.matches)
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])

  const theme: Theme = choice ?? (systemDark ? 'dark' : 'light')

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? CHARCOAL : PAPER)
  }, [theme])

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark'
    setChoice(next)
    saveSetting('theme', next)
  }

  return { theme, toggleTheme }
}
