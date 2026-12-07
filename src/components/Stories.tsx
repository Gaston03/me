import { Fragment } from 'react'
import { useLang } from '../i18n/context'

export function Stories() {
  const { t } = useLang()

  return (
    <section className="wrap stories" id="stories" aria-label={t.nav.stories}>
      {t.chapters.map((chapter, i) => (
        <Fragment key={chapter.numeral}>
          <div className="chapter">
            <div className="chapter__head">
              <span className="chapter__numeral" aria-hidden="true">
                {chapter.numeral}
              </span>
              <h2 className="chapter__title">{chapter.title}</h2>
            </div>
            <div className="chapter__stories">
              {chapter.stories.map((story) => (
                <article className="story" key={story.title}>
                  <p className="eyebrow">{story.kicker}</p>
                  <h3 className="story__title">{story.title}</h3>
                  <p className="story__body">{story.body}</p>
                  <p className="story__stack">{story.stack}</p>
                </article>
              ))}
            </div>
          </div>
          {i === 0 && <blockquote className="pullquote">{t.pullQuote}</blockquote>}
        </Fragment>
      ))}
    </section>
  )
}
