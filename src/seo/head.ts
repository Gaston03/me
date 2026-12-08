import type { Lang } from '../content/types'
import { dictionaries, PATHS } from '../i18n/dictionaries'
import { PERSON, SAME_AS, SITE_URL } from './site'

const LANGS: Lang[] = ['en', 'fr']

const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const abs = (path: string) => (SITE_URL ? SITE_URL + path : path)

const KNOWS_ABOUT = [
  'Software engineering',
  'Full-stack development',
  'Spring Boot',
  'React',
  'Next.js',
  'React Native',
  'Flutter',
  'TypeScript',
  'Java',
  'Python',
  'Large language models',
  'AI agents',
  'Retrieval-augmented generation',
  'Keycloak',
  'OAuth 2.0',
  'FHIR',
  'DHIS2',
  'Digital health',
  'Fintech',
  'Mobile Money',
  'Google Cloud',
  'AWS',
  'Docker',
]

function jsonLd(lang: Lang): string {
  const t = dictionaries[lang]
  const personId = abs('/#person')
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfilePage',
        '@id': abs(PATHS[lang]) + '#page',
        url: abs(PATHS[lang]),
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: lang,
        mainEntity: { '@id': personId },
        isPartOf: { '@id': abs('/#website') },
      },
      {
        '@type': 'WebSite',
        '@id': abs('/#website'),
        url: abs('/'),
        name: PERSON.name,
        inLanguage: LANGS,
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: PERSON.name,
        givenName: PERSON.givenName,
        familyName: PERSON.familyName,
        jobTitle: t.seo.jobTitle,
        description: t.meta.description,
        url: abs(PATHS[lang]),
        image: abs('/icon-512.png'),
        email: `mailto:${PERSON.email}`,
        telephone: PERSON.telephone,
        address: { '@type': 'PostalAddress', addressLocality: 'Conakry', addressCountry: 'GN' },
        homeLocation: { '@type': 'Place', name: 'Conakry, Guinea' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'SupMTI' },
        hasCredential: [
          { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: "Master's in Software Engineering" },
          { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: "Bachelor's in Computer System Engineering" },
        ],
        worksFor: [
          { '@type': 'Organization', name: 'ASIFOM Global Investment' },
          { '@type': 'Organization', name: 'Global Itec' },
        ],
        knowsAbout: KNOWS_ABOUT,
        knowsLanguage: ['fr', 'en'],
        ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
      },
    ],
  }
  // Keep "</script>" (or any "<") from closing the tag early.
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

/** Every per-language tag of a page's <head>, as HTML. Used by the prerender step. */
export function buildHead(lang: Lang): string {
  const t = dictionaries[lang]
  const other = LANGS.filter((l) => l !== lang)
  const ogImage = abs(`/og-${lang}.png`)
  const tags = [
    `<title>${esc(t.meta.title)}</title>`,
    `<meta name="description" content="${esc(t.meta.description)}" />`,
    `<meta name="author" content="${PERSON.name}" />`,
    `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />`,
  ]

  if (SITE_URL) {
    tags.push(`<link rel="canonical" href="${abs(PATHS[lang])}" />`)
    for (const l of LANGS) tags.push(`<link rel="alternate" hreflang="${l}" href="${abs(PATHS[l])}" />`)
    tags.push(`<link rel="alternate" hreflang="x-default" href="${abs('/')}" />`)
    tags.push(`<meta property="og:url" content="${abs(PATHS[lang])}" />`)
  }

  tags.push(
    `<meta property="og:type" content="profile" />`,
    `<meta property="og:site_name" content="${PERSON.name}" />`,
    `<meta property="og:title" content="${esc(t.meta.title)}" />`,
    `<meta property="og:description" content="${esc(t.meta.description)}" />`,
    `<meta property="og:locale" content="${t.seo.ogLocale}" />`,
    ...other.map((l) => `<meta property="og:locale:alternate" content="${dictionaries[l].seo.ogLocale}" />`),
    `<meta property="og:image" content="${ogImage}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(t.seo.ogImageAlt)}" />`,
    `<meta property="profile:first_name" content="${PERSON.givenName}" />`,
    `<meta property="profile:last_name" content="${PERSON.familyName}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(t.meta.title)}" />`,
    `<meta name="twitter:description" content="${esc(t.meta.description)}" />`,
    `<meta name="twitter:image" content="${ogImage}" />`,
    `<meta name="twitter:image:alt" content="${esc(t.seo.ogImageAlt)}" />`,
    `<script type="application/ld+json">${jsonLd(lang)}</script>`,
  )
  return tags.join('\n    ')
}
