import type { Lang } from '../content/types'
import { useLang } from '../i18n/context'

const OPTIONS: { code: Lang; label: string; name: string }[] = [
  { code: 'en', label: 'EN', name: 'English' },
  { code: 'fr', label: 'FR', name: 'Français' },
]

export function LangSwitch() {
  const { lang, setLang } = useLang()

  return (
    <div className="lang" role="group" aria-label="Language / Langue">
      {OPTIONS.map((o) => (
        <button
          key={o.code}
          type="button"
          lang={o.code}
          className="lang__btn"
          aria-pressed={lang === o.code}
          aria-label={o.name}
          onClick={() => setLang(o.code)}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}
