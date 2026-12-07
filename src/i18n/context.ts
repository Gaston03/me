import { createContext, useContext } from 'react'
import type { Content, Lang } from '../content/types'
import { en } from '../content/en'

export const STORAGE_KEY = 'lang'

/** A choice made with the switch wins; otherwise the browser's preferred languages decide, English as fallback. */
export function detectLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'fr') return saved
  } catch {
    // storage unavailable (private mode): fall through to the browser
  }
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language]
  for (const tag of preferred) {
    const code = tag?.toLowerCase().slice(0, 2)
    if (code === 'fr' || code === 'en') return code
  }
  return 'en'
}

export interface LangState {
  lang: Lang
  t: Content
  setLang: (lang: Lang) => void
}

export const LangContext = createContext<LangState>({ lang: 'en', t: en, setLang: () => {} })

export const useLang = () => useContext(LangContext)
