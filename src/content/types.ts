export type Lang = 'en' | 'fr'

export interface Story {
  kicker: string
  title: string
  body: string
  stack: string
}

export interface Chapter {
  numeral: string
  title: string
  stories: Story[]
}

export interface Dispatch {
  number: number
  dates: string
  company: string
  role: string
  dateline: string
  body: string
}

export interface IndexGroup {
  label: string
  items: string[]
}

export interface Content {
  meta: { title: string; description: string }
  seo: { jobTitle: string; ogLocale: string; ogImageAlt: string; skipLink: string }
  topbar: { issue: string; edition: string; switchTo: string }
  nav: { stories: string; dispatches: string; index: string; letters: string }
  menu: { open: string; close: string; hint: string }
  hero: {
    kicker: string
    firstNames: string
    lastName: string
    deck: string
    ctaEmail: string
    ctaWhatsapp: string
  }
  letter: { label: string; page: string; body: string }
  chapters: Chapter[]
  pullQuote: string
  dispatches: {
    title: string
    intro: string
    label: string
    items: Dispatch[]
    education: string
  }
  index: { title: string; groups: IndexGroup[] }
  letters: {
    heading: string
    label: string
    call: string
    whatsapp: string
    cv: string
    copyright: string
    printed: string
  }
}
