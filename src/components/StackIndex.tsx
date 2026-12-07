import { useLang } from '../i18n/context'

export function StackIndex() {
  const { t } = useLang()

  return (
    <section className="wrap index" id="index">
      <h2 className="section-title">{t.index.title}</h2>
      <div className="index__columns">
        {t.index.groups.map((group) => (
          <div className="index__group" key={group.label}>
            <h3 className="index__label">{group.label}</h3>
            <ul>
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
