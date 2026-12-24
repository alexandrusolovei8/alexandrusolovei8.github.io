import { Contact } from './components/Contact'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Journey } from './components/Journey'
import { Projects } from './components/Projects'
import { Research } from './components/Research'
import { Skills } from './components/Skills'
import { ui } from './data/profile'
import { useLanguage } from './lib/i18n'

export function App() {
  const { t } = useLanguage()
  return (
    <>
      <a
        href="#main"
        className="button button-primary fixed top-3 left-3 z-40 -translate-y-24 focus-visible:translate-y-0"
      >
        {t(ui.skipToContent)}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <Projects />
        <Research />
        <Journey />
        <Skills />
      </main>
      <Contact />
    </>
  )
}
