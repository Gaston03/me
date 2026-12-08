import type { Content, Lang } from '../content/types'
import { en } from '../content/en'
import { fr } from '../content/fr'

export const dictionaries: Record<Lang, Content> = { en, fr }

/** Each language lives at its own URL so both versions can be indexed. */
export const PATHS: Record<Lang, string> = { en: '/', fr: '/fr/' }

export const langFromPath = (pathname: string): Lang => (pathname.startsWith('/fr') ? 'fr' : 'en')
