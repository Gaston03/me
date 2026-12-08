import type { Lang } from '../content/types'
import { STORAGE_KEY, useLang } from '../i18n/context'
import { PATHS } from '../i18n/dictionaries'

const OPTIONS: { code: Lang; label: string; name: string }[] = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'fr', label: 'FR', name: 'Français' },
]

/** Real links (crawlable), so each language version is discoverable; the choice is remembered. */
export function LangSwitch() {
  const { lang } = useLang()

  const remember = (code: Lang) => {
    try {
      localStorage.setItem(STORAGE_KEY, code)
    } catch {
      // storage unavailable: the link still works
    }
  }

  return (
    <div className="lang" role="group" aria-label="Language / Langue">
      {OPTIONS.map((o) => (
        <a
          key={o.code}
          href={PATHS[o.code]}
          hrefLang={o.code}
          lang={o.code}
          className="lang__btn"
          aria-label={o.name}
          aria-current={lang === o.code ? 'page' : undefined}
          onClick={() => remember(o.code)}
        >
          {o.label}
        </a>
      ))}
    </div>
  )
}
