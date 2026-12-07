import { useEffect, useState, type ReactNode } from 'react'
import type { Lang } from '../content/types'
import { en } from '../content/en'
import { fr } from '../content/fr'
import { LangContext, STORAGE_KEY, detectLang } from './context'

const dictionaries = { en, fr }

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectLang)
  const t = dictionaries[lang]

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.description)
  }, [lang, t])

  const setLang = (next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // storage unavailable: the choice lasts for this visit only
    }
  }

  return <LangContext.Provider value={{ lang, t, setLang }}>{children}</LangContext.Provider>
}
