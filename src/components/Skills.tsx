import { skills, ui } from '../data/profile'
import { useLanguage } from '../lib/i18n'

export function Skills() {
  const { t } = useLanguage()
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-rule">
      <div className="wrap py-20 lg:py-28">
        <h2 id="skills-title" className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
          {t(ui.skillsTitle)}
        </h2>
        <p className="mt-4 text-muted">{t(ui.skillsIntro)}</p>
        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((column) => (
            <div key={column.title.en}>
              <h3 className="border-t-2 border-ink pt-3 pb-3 font-bold lg:min-h-[4.5rem]">{t(column.title)}</h3>
              <ul className="grid grid-cols-2 gap-x-6 font-mono text-[0.8125rem] sm:grid-cols-1">
                {column.items.map((item) => (
                  <li key={typeof item === 'string' ? item : item.en} className="border-t border-rule py-2.5">
                    {typeof item === 'string' ? item : t(item)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
