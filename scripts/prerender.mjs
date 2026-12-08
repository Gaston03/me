// Writes a fully rendered HTML page per language (dist/index.html, dist/fr/index.html),
// plus sitemap.xml and robots.txt. Runs after `vite build` and the SSR build of src/entry-server.ts.
import fs from 'node:fs'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = path.resolve('dist')
const serverDir = path.resolve('dist-server')
const { render, PATHS, SITE_URL } = await import(pathToFileURL(path.join(serverDir, 'entry-server.js')).href)

const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf8')
if (!template.includes('<!--app-html-->') || !/<!--app-head-->[\s\S]*?<!--\/app-head-->/.test(template)) {
  throw new Error('index.html is missing the <!--app-head--> / <!--app-html--> markers')
}

for (const [lang, route] of Object.entries(PATHS)) {
  const { html, head } = render(lang)
  const page = template
    .replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
    .replace(/<!--app-head-->[\s\S]*?<!--\/app-head-->/, () => head)
    .replace('<!--app-html-->', () => html)
  const file = path.join(dist, route, 'index.html')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, page)
  console.log(`prerendered ${route} (${lang})`)
}

const robots = ['User-agent: *', 'Allow: /']
if (SITE_URL) {
  const today = new Date().toISOString().slice(0, 10)
  const alternates = [
    ...Object.entries(PATHS).map(
      ([lang, route]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE_URL}${route}" />`,
    ),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE_URL}/" />`,
  ].join('\n')
  const urls = Object.values(PATHS)
    .map((route) => `  <url>\n    <loc>${SITE_URL}${route}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n  </url>`)
    .join('\n')
  fs.writeFileSync(
    path.join(dist, 'sitemap.xml'),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`,
  )
  robots.push('', `Sitemap: ${SITE_URL}/sitemap.xml`)
  console.log('wrote sitemap.xml')
} else {
  console.warn(
    '\n⚠ VITE_SITE_URL is not set: canonical, hreflang, og:url and sitemap.xml were skipped.\n' +
      '  Add VITE_SITE_URL=https://your-domain to .env and build again before deploying.\n',
  )
}
fs.writeFileSync(path.join(dist, 'robots.txt'), robots.join('\n') + '\n')

fs.rmSync(serverDir, { recursive: true, force: true })
