import { StrictMode, createElement } from 'react'
import { renderToString } from 'react-dom/server'
import App from './App'
import type { Lang } from './content/types'
import { PATHS } from './i18n/dictionaries'
import { buildHead } from './seo/head'
import { SITE_URL } from './seo/site'

export { PATHS, SITE_URL }

/** Server render of one language version, for scripts/prerender.mjs. */
export function render(lang: Lang) {
  const html = renderToString(createElement(StrictMode, null, createElement(App, { lang })))
  return { html, head: buildHead(lang) }
}
