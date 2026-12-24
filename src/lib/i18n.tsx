import { createContext, use, useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { ui } from '../data/profile'
import type { Lang, Text } from '../data/types'
import { readSetting, saveSetting } from './storage'

interface LanguageValue {
  lang: Lang
  setLang: (lang: Lang) => void
  /** Picks the string for the current language. */
  t: (text: Text) => string
}

const LanguageContext = createContext<LanguageValue | null>(null)

const isLang = (value: string | null): value is Lang => value === 'en' || value === 'es'

/** `?lang=es` wins (to share a link in Spanish), then the last choice, then English. */
function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (isLang(fromUrl)) return fromUrl
  const saved = readSetting('lang')
  return isLang(saved) ? saved : 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState(initialLang)

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    saveSetting('lang', next)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = ui.metaTitle[lang]
  }, [lang])

  const value = useMemo(() => ({ lang, setLang, t: (text: Text) => text[lang] }), [lang, setLang])
  return <LanguageContext value={value}>{children}</LanguageContext>
}

export function useLanguage(): LanguageValue {
  const value = use(LanguageContext)
  if (!value) throw new Error('useLanguage needs a LanguageProvider')
  return value
}
