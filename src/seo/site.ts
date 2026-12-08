/**
 * Public address of the site, without a trailing slash, e.g. https://gastontonguino.com.
 * Set it in `.env` as VITE_SITE_URL. Canonical URLs, hreflang, Open Graph and the sitemap need it.
 */
export const SITE_URL: string = (import.meta.env.VITE_SITE_URL ?? '').replace(/\/+$/, '')

/** Profiles that are also you (LinkedIn, GitHub...). Search engines use them to connect your identity. */
export const SAME_AS: string[] = []

export const PERSON = {
  name: 'Gaston Pascal Tonguino',
  givenName: 'Gaston Pascal',
  familyName: 'Tonguino',
  email: 'pgastong03@gmail.com',
  telephone: '+224612478780',
}
