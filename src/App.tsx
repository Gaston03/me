import { Dispatches } from './components/Dispatches'
import { EditorLetter } from './components/EditorLetter'
import { Hero } from './components/Hero'
import { Letters } from './components/Letters'
import { SkipLink } from './components/SkipLink'
import { StackIndex } from './components/StackIndex'
import { Stories } from './components/Stories'
import type { Lang } from './content/types'
import { LangProvider } from './i18n/LangProvider'

export default function App({ lang }: { lang: Lang }) {
  return (
    <LangProvider lang={lang}>
      <SkipLink />
      <Hero />
      <main id="content">
        <EditorLetter />
        <Stories />
        <Dispatches />
        <StackIndex />
      </main>
      <Letters />
    </LangProvider>
  )
}
