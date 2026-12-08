import { useEffect, useRef, useState } from 'react'
import { contact } from '../content/contact'
import { useLang } from '../i18n/context'
import { LangSwitch } from './LangSwitch'
import { OrbitMark } from './OrbitMark'

// Section nodes on the big orbit, in the drawing's coordinates (viewBox 0 200 390 260).
// `label` is where the name sits, as a share of the box.
const NODES = [
  { id: 'stories', node: [42, 363], label: { left: '5.6%', top: '68%' } },
  { id: 'dispatches', node: [215, 259], label: { left: '38.5%', top: '5%' } },
  { id: 'index', node: [350, 291], label: { left: '76%', top: '40%' } },
  { id: 'letters', node: [175, 401], label: { left: '36%', top: '82%' } },
] as const

/**
 * Mobile menu (hidden from 641px up). The button is the Orbit logo; opening it, the menu
 * grows out of the button in a circle, and the four sections sit as nodes on a large orbit.
 */
export function OrbitMenu() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const button = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLDivElement>(null)

  const toggle = () => {
    const r = button.current?.getBoundingClientRect()
    if (r && panel.current) {
      panel.current.style.setProperty('--menu-x', `${r.left + r.width / 2}px`)
      panel.current.style.setProperty('--menu-y', `${r.top + r.height / 2}px`)
    }
    setOpen((o) => !o)
  }

  useEffect(() => {
    if (!open) return
    const root = document.documentElement
    root.classList.add('menu-open')
    panel.current?.querySelector<HTMLElement>('a')?.focus({ preventScroll: true })
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    const onWide = () => window.innerWidth > 640 && setOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onWide)
    return () => {
      root.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onWide)
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <>
      <button
        ref={button}
        type="button"
        className="menu-btn"
        aria-expanded={open}
        aria-controls="orbit-menu"
        aria-label={open ? t.menu.close : t.menu.open}
        onClick={toggle}
      >
        <OrbitMark size={34} />
      </button>

      <div
        ref={panel}
        id="orbit-menu"
        className="orbit-menu"
        data-open={open}
        inert={!open}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
      >
        <nav className="orbit-menu__map" aria-label="Sections">
          <svg viewBox="0 200 390 260" aria-hidden="true" focusable="false">
            <g transform="rotate(-20 195 330)">
              <ellipse cx="195" cy="330" rx="165" ry="62" fill="none" className="orbit-menu__ring" />
              <circle cx="195" cy="330" r="64" fill="var(--sun)" />
              <path d="M30 330 A165 62 0 0 0 360 330" fill="none" stroke="var(--bg)" strokeWidth="8" />
              <path d="M30 330 A165 62 0 0 0 360 330" fill="none" className="orbit-menu__ring orbit-menu__ring--front" />
            </g>
            {NODES.map(({ id, node }) => (
              <circle key={id} cx={node[0]} cy={node[1]} r="6" fill="var(--ink)" stroke="var(--bg)" strokeWidth="3" />
            ))}
          </svg>
          {NODES.map(({ id, label }) => (
            <a key={id} href={`#${id}`} className="orbit-menu__link" style={label} onClick={close}>
              {t.nav[id]}
            </a>
          ))}
        </nav>
        <p className="orbit-menu__hint">{t.menu.hint}</p>

        <div className="orbit-menu__actions">
          <div className="hero__actions">
            <a className="pill pill--solid" href={`mailto:${contact.email}`}>
              {t.hero.ctaEmail}
            </a>
            <a className="pill" href={contact.whatsappHref} target="_blank" rel="noopener noreferrer">
              {t.hero.ctaWhatsapp}
            </a>
          </div>
          <div className="orbit-menu__foot">
            <a href={contact.cvHref} download>
              {t.letters.cv}
            </a>
            <LangSwitch />
          </div>
        </div>
      </div>
    </>
  )
}
