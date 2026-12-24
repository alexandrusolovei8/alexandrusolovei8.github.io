import { GraduationCap } from 'lucide-react'
import { research, ui } from '../data/profile'
import { useLanguage } from '../lib/i18n'
import { ExternalLink } from './ExternalLink'
import { GitHubIcon } from './icons'

export function Research() {
  const { t } = useLanguage()
  return (
    <section aria-labelledby="research-title" className="wrap pt-16 pb-20 lg:pb-28">
      <h2 id="research-title" className="text-2xl font-bold tracking-[-0.02em]">
        {t(ui.researchTitle)}
      </h2>
      <ul className="mt-6 grid border-y border-rule max-lg:divide-y max-lg:divide-rule lg:grid-cols-2 lg:divide-x lg:divide-rule">
        {research.map((item) => (
          <li key={item.title.en} className="flex flex-col py-7 lg:px-8 lg:first:pl-0 lg:last:pr-0">
            <h3 className="text-lg font-semibold">
              {t(item.title)}
            </h3>
            <p className="mt-2 leading-relaxed text-muted">
              {t(item.body)}
            </p>
            <ul className="mt-4 mb-5 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs">
              {item.tags.map((tag) => (
                <li key={tag.en}>
                  {t(tag)}
                </li>
              ))}
            </ul>
            <p className="mt-auto text-sm">
              {item.url ? (
                <ExternalLink
                  href={item.url}
                  context={t(item.title)}
                  className="inline-flex min-h-6 items-center gap-2 font-semibold underline decoration-control underline-offset-4 hover:decoration-ink"
                >
                  <GitHubIcon />
                  {t(ui.viewRepository)}
                </ExternalLink>
              ) : (
                <span className="inline-flex min-h-6 items-center gap-2 text-muted">
                  <GraduationCap className="size-4" aria-hidden="true" />
                  {t(item.status)}
                </span>
              )}
            </p>
          </li>
        ))}
      </ul>
    </section>
  )
}
