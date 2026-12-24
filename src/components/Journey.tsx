import { MapPin } from 'lucide-react'
import { journey, languages, ui } from '../data/profile'
import { useLanguage } from '../lib/i18n'

export function Journey() {
  const { t } = useLanguage()
  return (
    <section id="journey" aria-labelledby="journey-title" className="border-t border-rule bg-surface">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-[18rem_1fr] lg:gap-20 lg:py-28">
        <div>
          <h2 id="journey-title" className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
            {t(ui.journeyTitle)}
          </h2>
          <p className="mt-4 leading-relaxed text-muted">{t(ui.journeyIntro)}</p>
        </div>

        <div>
          <ol className="border-l border-rule">
            {journey.map((entry) => (
              <li key={entry.title.en} className="relative pb-12 pl-7 last:pb-0 sm:pl-9">
                <span
                  aria-hidden="true"
                  className="absolute top-2 -left-[5.5px] size-2.5 rounded-full border-2 border-accent bg-surface"
                />
                <p className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm">
                  {entry.period && <span className="font-mono">{t(entry.period)}</span>}
                  <span className="inline-flex items-center gap-1.5 text-muted">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {t(entry.place)}
                  </span>
                  {entry.grade && <span className="font-mono font-semibold text-accent">{t(entry.grade)}</span>}
                </p>
                <h3 className="mt-3 text-xl font-bold tracking-tight">
                  {t(entry.title)}
                </h3>
                <p className="mt-1 font-medium">
                  {t(entry.institution)}
                </p>
                <ul className="mt-3 max-w-[42rem] space-y-1.5 leading-relaxed text-muted">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight.en}>
                      {t(highlight)}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>

          <h3 className="mt-14 text-xl font-bold tracking-tight">{t(ui.languagesTitle)}</h3>
          <dl className="mt-4 grid border-y border-rule max-sm:divide-y max-sm:divide-rule sm:grid-cols-4">
            {languages.map(({ name, level, certificate }) => (
              <div key={name.en} className="flex items-baseline justify-between gap-3 py-4 sm:block">
                <dt className="font-medium">
                  {t(name)}
                </dt>
                <dd className="font-mono text-sm sm:mt-1">
                  {t(level)}
                  {certificate && <span className="text-muted max-sm:ml-2 sm:block">{t(certificate)}</span>}
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 leading-relaxed text-muted">{t(ui.languagesNote)}</p>
        </div>
      </div>
    </section>
  )
}
