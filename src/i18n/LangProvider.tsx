import { useEffect, type ReactNode } from 'react'
import type { Lang } from '../content/types'
import { LangContext } from './context'
import { dictionaries } from './dictionaries'

export function LangProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const t = dictionaries[lang]

  // The prerendered pages already carry the right <html lang> and <title>; this keeps dev in step.
  useEffect(() => {
    document.documentElement.lang = lang
    document.title = t.meta.title
  }, [lang, t])

  return <LangContext.Provider value={{ lang, t }}>{children}</LangContext.Provider>
}
