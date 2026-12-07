import { useLang } from '../i18n/context'

export function EditorLetter() {
  const { t } = useLang()
  const [first, ...rest] = Array.from(t.letter.body)

  return (
    <section className="wrap letter" aria-label={t.letter.label}>
      <p className="eyebrow letter__label">
        {t.letter.label}
        <br />
        {t.letter.page}
      </p>
      <p className="letter__body">
        <span className="letter__drop" aria-hidden="true">
          {first}
        </span>
        <span className="sr-only">{first}</span>
        {rest.join('')}
      </p>
    </section>
  )
}
