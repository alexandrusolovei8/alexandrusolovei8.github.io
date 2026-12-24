import { ArrowDown, MapPin } from 'lucide-react'
import { profile, ui } from '../data/profile'
import { useLanguage } from '../lib/i18n'
import { CvLink } from './CvLink'
import { ExternalLink } from './ExternalLink'
import { GitHubIcon } from './icons'

export function Hero() {
  const { t } = useLanguage()
  return (
    <section id="top" className="wrap pt-12 pb-14 sm:pt-16 lg:pt-20">
      <p className="flex items-center gap-2.5 text-sm font-medium">
        <MapPin className="size-4 shrink-0 text-accent" aria-hidden="true" />
        {t(profile.availability)}
      </p>

      <h1 className="mt-6 text-[clamp(2.375rem,4.7vw,4.25rem)] leading-[1.02] font-bold tracking-[-0.035em]">
        <KeepHyphens text={t(profile.role)} />
        <span className="sr-only">: </span>
        <span className="mt-2 block font-serif text-[0.94em] leading-[1.04] font-normal tracking-[-0.015em] text-accent italic">
          <KeepHyphens text={t(profile.positioning)} />
        </span>
      </h1>

      <div className="mt-8 grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
        <p className="max-w-[40rem] text-lg leading-relaxed text-muted">{t(profile.narrative)}</p>
        <div className="flex flex-wrap gap-3">
          <a href="#projects" className="button button-primary">
            {t(ui.exploreProjects)}
            <ArrowDown className="size-4" aria-hidden="true" />
          </a>
          <ExternalLink href={profile.github} className="button">
            <GitHubIcon />
            GitHub
          </ExternalLink>
          <CvLink className="button" />
        </div>
      </div>

      <ul className="mt-12 grid border-y border-rule max-md:divide-y max-md:divide-rule md:grid-cols-[1fr_1fr_1.5fr] md:divide-x md:divide-rule">
        {profile.proof.map((item) => (
          <li key={item.label.en} className="py-5 md:px-6 md:first:pl-0 md:last:pr-0">
            <p className="flex flex-wrap items-baseline gap-x-2">
              <strong className="font-mono text-lg font-semibold tracking-tight">{t(item.value)}</strong>
              <span className="text-sm font-medium">{t(item.label)}</span>
            </p>
            <p className="mt-1 text-sm text-muted">{t(item.detail)}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Stops "local-first" from breaking at its hyphen in large type. */
function KeepHyphens({ text }: { text: string }) {
  return text.split(/(\S+-\S+)/).map((part, index) =>
    part.includes('-') ? (
      <span key={index} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  )
}
