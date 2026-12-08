import { createContext, useContext } from 'react'
import type { Content, Lang } from '../content/types'
import { en } from '../content/en'

/** localStorage key for a language picked with the switch (read by the redirect script in index.html). */
export const STORAGE_KEY = 'lang'

export interface LangState {
  lang: Lang
  t: Content
}

export const LangContext = createContext<LangState>({ lang: 'en', t: en })

export const useLang = () => useContext(LangContext)
