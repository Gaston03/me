import { Dispatches } from './components/Dispatches'
import { EditorLetter } from './components/EditorLetter'
import { Hero } from './components/Hero'
import { Letters } from './components/Letters'
import { StackIndex } from './components/StackIndex'
import { Stories } from './components/Stories'
import { LangProvider } from './i18n/LangProvider'

export default function App() {
  return (
    <LangProvider>
      <Hero />
      <main>
        <EditorLetter />
        <Stories />
        <Dispatches />
        <StackIndex />
      </main>
      <Letters />
    </LangProvider>
  )
}
