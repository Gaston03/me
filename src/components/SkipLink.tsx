import { useLang } from '../i18n/context'

export function SkipLink() {
  const { t } = useLang()
  return (
    <a className="skip-link" href="#content">
      {t.seo.skipLink}
    </a>
  )
}
