import { contact } from '../content/contact'
import { useLang } from '../i18n/context'

export function Letters() {
  const { t } = useLang()
  const l = t.letters

  return (
    <footer className="wrap letters" id="letters" aria-labelledby="letters-heading">
      <h2 id="letters-heading" className="sr-only">
        {l.heading}
      </h2>
      <div className="letters__main">
        <p className="eyebrow letters__label">{l.label}</p>
        <div className="letters__content">
          <a className="letters__email" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <div className="letters__links">
            <a href={contact.phoneHref}>
              {l.call} · {contact.phoneDisplay}
            </a>
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
              {l.whatsapp} · {contact.phoneDisplay}
            </a>
            <a href={contact.cvHref} download>
              {l.cv}
            </a>
          </div>
        </div>
      </div>
      <div className="letters__colophon">
        <span>{l.copyright}</span>
        <span>{l.printed}</span>
      </div>
    </footer>
  )
}
