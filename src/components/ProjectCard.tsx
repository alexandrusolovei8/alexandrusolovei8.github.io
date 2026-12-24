import { BookOpen } from 'lucide-react'
import { ui } from '../data/profile'
import type { Project } from '../data/types'
import { useLanguage } from '../lib/i18n'
import { ExternalLink } from './ExternalLink'
import { DemoIcon } from './DemoIcon'
import { GitHubIcon } from './icons'
import { ProjectPreview } from './ProjectPreview'
import type { CardSize } from './Projects'

/** Between lg and xl half a row is too narrow for a laptop, so those cards take a whole one. */
const SPAN: Record<CardSize, string> = {
  full: 'flex flex-col lg:col-span-6 lg:grid lg:grid-cols-[1.25fr_1fr]',
  half: 'flex flex-col lg:col-span-6 lg:max-xl:grid lg:max-xl:grid-cols-[1.25fr_1fr] xl:col-span-3',
  third: 'flex flex-col lg:col-span-2',
}

interface ProjectCardProps {
  project: Project
  size: CardSize
  onOpenCaseStudy: () => void
}

export function ProjectCard({ project, size, onOpenCaseStudy }: ProjectCardProps) {
  const { t } = useLanguage()
  const titleId = `${project.id}-title`
  return (
    <li
      data-project={project.id}
      style={{ viewTransitionName: project.id }}
      className={`group/card min-w-0 overflow-hidden rounded-2xl border border-rule bg-surface ${SPAN[size]}`}
    >
      <div className="bg-stage px-4 pt-8 pb-4 sm:px-6">
        <ProjectPreview project={project} />
      </div>

      <article aria-labelledby={titleId} className="@container flex flex-1 flex-col p-6 sm:p-7">
        <h3 id={titleId} className="text-2xl font-bold tracking-[-0.02em]">
          {project.name}
        </h3>
        <p className="mt-2.5 leading-relaxed text-muted">{t(project.summary)}</p>

        <ul className="mt-6 mb-7 border-t border-rule @max-md:divide-y @max-md:divide-rule @md:grid @md:grid-cols-3 @md:gap-x-5">
          {project.metrics.map((metric) => (
            <li
              key={metric.value.en}
              className="py-2.5 @max-md:flex @max-md:flex-wrap @max-md:items-baseline @max-md:gap-x-2"
            >
              <strong className="block font-mono text-[0.8125rem] font-semibold text-accent">
                {t(metric.value)}
              </strong>
              <span className="text-[0.8125rem] text-muted">{t(metric.label)}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-2">
          <ExternalLink
            href={project.demo.url}
            context={project.name}
            className="button button-small button-accent"
          >
            <DemoIcon kind={project.demo.kind} />
            {t(project.demo.label)}
          </ExternalLink>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={`${t(ui.caseStudy)} ${project.name}`}
            onClick={onOpenCaseStudy}
            className="button button-small"
          >
            <BookOpen className="size-4" aria-hidden="true" />
            {t(ui.caseStudy)}
          </button>
          <ExternalLink href={project.github} context={project.name} className="button button-small">
            <GitHubIcon />
            {/* Narrow cards show only the mark, so the three buttons stay on one line. */}
            <span className={size === 'third' ? 'sr-only' : ''}>GitHub</span>
          </ExternalLink>
        </div>
        {project.demo.note && <p className="mt-3 text-xs leading-relaxed text-muted">{t(project.demo.note)}</p>}
      </article>
    </li>
  )
}
