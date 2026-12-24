import { Moon, Sun } from 'lucide-react'
import { profile, ui } from '../data/profile'
import type { Lang } from '../data/types'
import { useLanguage } from '../lib/i18n'
import { useTheme } from '../lib/useTheme'
import { CvLink } from './CvLink'

const LANGS: Lang[] = ['en', 'es']

const LINKS = [
  { href: '#projects', label: ui.nav.projects },
  { href: '#journey', label: ui.nav.journey },
  { href: '#skills', label: ui.nav.skills },
  { href: '#contact', label: ui.nav.contact },
]

export function Header() {
  const { lang, setLang, t } = useLanguage()
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="sticky top-0 z-30 border-b border-rule bg-paper/90 backdrop-blur-md">
      <div className="wrap flex flex-wrap items-center gap-x-2 md:h-16 md:gap-x-6 md:flex-nowrap">
        <a href="#top" className="flex h-14 min-w-0 flex-1 items-center gap-2.5 text-[0.9375rem] leading-tight font-bold tracking-tight md:h-auto md:flex-none">
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-lg bg-ink text-xs font-extrabold text-paper"
          >
            {profile.monogram}
          </span>
          <span className="text-balance max-[21rem]:sr-only">{profile.name}</span>
        </a>

        <nav
          aria-label={t(ui.nav.label)}
          className="order-last -mx-5 w-[calc(100%+2.5rem)] border-t border-rule px-5 md:order-none md:mx-0 md:ml-auto md:w-auto md:border-0 md:px-0"
        >
          <ul className="flex justify-between md:justify-start md:gap-7">
            {LINKS.map(({ href, label }) => (
              <li key={href}>
                <a
                  href={href}
                  className="flex h-11 items-center text-sm font-medium text-muted transition-colors hover:text-ink"
                >
                  {t(label)}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1 md:ml-0">
          <div role="group" aria-label={t(ui.language)} className="flex font-mono text-xs">
            {LANGS.map((code) => (
              <button
                key={code}
                type="button"
                aria-pressed={lang === code}
                onClick={() => setLang(code)}
                className="grid h-10 min-w-8 place-items-center rounded-md text-muted transition-colors hover:text-ink aria-pressed:font-bold aria-pressed:text-ink aria-pressed:underline aria-pressed:decoration-2 aria-pressed:underline-offset-4"
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={t(theme === 'dark' ? ui.toLight : ui.toDark)}
            className="grid size-10 place-items-center rounded-md text-muted transition-colors hover:text-ink"
          >
            {theme === 'dark' ? <Sun className="size-[1.125rem]" /> : <Moon className="size-[1.125rem]" />}
          </button>
          <CvLink compact className="button button-small ml-1 max-sm:w-10 max-sm:px-0" />
        </div>
      </div>
    </header>
  )
}
