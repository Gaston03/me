import { HarmattanCanvas } from '../canvas/HarmattanCanvas'
import { contact } from '../content/contact'
import { useLang } from '../i18n/context'
import { LangSwitch } from './LangSwitch'
import { OrbitMark } from './OrbitMark'
import { OrbitMenu } from './OrbitMenu'

export function Hero() {
  const { t } = useLang()

  return (
    <header className="hero" id="top">
      <HarmattanCanvas />
      <div className="wrap hero__bar">
        <div className="topbar">
          <span className="topbar__issue">{t.topbar.issue}</span>
          <a className="topbar__brand" href="#top">
            <OrbitMark size={30} />
            <span>
              G. P. <strong>{t.hero.lastName}</strong>
            </span>
          </a>
          <nav className="topbar__nav" aria-label="Sections">
            <a href="#stories">{t.nav.stories}</a>
            <a href="#dispatches">{t.nav.dispatches}</a>
            <a href="#index">{t.nav.index}</a>
            <a href="#letters">{t.nav.letters}</a>
          </nav>
          <div className="topbar__end">
            <span className="topbar__edition">{t.topbar.edition}</span>
            <LangSwitch />
          </div>
          <OrbitMenu />
        </div>
      </div>
      <div className="wrap hero__body">
        <p className="eyebrow eyebrow--sun">{t.hero.kicker}</p>
        <h1 className="hero__title">
          {t.hero.firstNames} <span className="hero__last">{t.hero.lastName}</span>
        </h1>
        <div className="hero__foot">
          <p className="hero__deck">{t.hero.deck}</p>
          <div className="hero__actions">
            <a className="pill pill--solid" href={`mailto:${contact.email}`}>
              {t.hero.ctaEmail}
            </a>
            <a className="pill" href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
              {t.hero.ctaWhatsapp}
            </a>
          </div>
        </div>
      </div>
    </header>
  )
}
