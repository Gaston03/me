import { useLang } from '../i18n/context'

export function Dispatches() {
  const { t } = useLang()
  const d = t.dispatches

  return (
    <section className="wrap dispatches" id="dispatches">
      <div className="dispatches__head">
        <h2 className="dispatches__title">{d.title}</h2>
        <p className="dispatches__intro">{d.intro}</p>
      </div>
      <div className="dispatches__grid">
        {d.items.map((item) => (
          <article className="dispatch" key={item.number}>
            <p className="eyebrow">
              {d.label} {item.number} · {item.dates}
            </p>
            <h3 className="dispatch__company">{item.company}</h3>
            <p className="dispatch__role">{item.role}</p>
            <p className="dispatch__body">
              <strong className="dispatch__dateline">{item.dateline}</strong> {item.body}
            </p>
          </article>
        ))}
      </div>
      <p className="dispatches__education">{d.education}</p>
    </section>
  )
}
