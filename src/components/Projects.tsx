import { useState } from 'react'
import { filters, projects, ui } from '../data/profile'
import type { Project, ProjectId } from '../data/types'
import { useLanguage } from '../lib/i18n'
import { withViewTransition } from '../lib/withViewTransition'
import { CaseStudyDrawer } from './CaseStudyDrawer'
import { ProjectCard } from './ProjectCard'

type FilterId = (typeof filters)[number]['id']
export type CardSize = 'full' | 'half' | 'third'

/**
 * The bento layout for any number of results: a lone flagship takes the whole
 * row, two share it, and the other projects fill the row below.
 */
function cardSize(project: Project, visible: Project[]): CardSize {
  const peers = visible.filter((other) => other.flagship === project.flagship).length
  if (visible.length === 2) return 'half'
  if (peers === 1) return 'full'
  return peers === 2 ? 'half' : 'third'
}

export function Projects() {
  const { t } = useLanguage()
  const [filter, setFilter] = useState<FilterId>('all')
  const [openId, setOpenId] = useState<ProjectId | null>(null)

  const matches = (id: FilterId) =>
    projects.filter((project) => id === 'all' || project.categories.includes(id))
  const visible = matches(filter)
  const open = projects.find((project) => project.id === openId)

  return (
    <section id="projects" aria-labelledby="projects-title" className="wrap pt-6 lg:pt-10">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div>
          <h2 id="projects-title" className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
            {t(ui.projectsTitle)}
          </h2>
          <p className="mt-4 max-w-[38rem] leading-relaxed text-muted">{t(ui.projectsIntro)}</p>
        </div>
        <div role="group" aria-label={t(ui.filterLabel)} className="flex flex-wrap gap-2">
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              aria-pressed={filter === id}
              onClick={() => withViewTransition(() => setFilter(id))}
              className="flex min-h-10 items-center gap-2 rounded-full border border-rule px-4 text-sm font-medium transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
            >
              {t(label)}
              <span className="font-mono text-xs opacity-70">{matches(id).length}</span>
            </button>
          ))}
        </div>
      </div>

      <ul className="mt-10 grid gap-5 lg:grid-cols-6">
        {visible.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            size={cardSize(project, visible)}
            onOpenCaseStudy={() => setOpenId(project.id)}
          />
        ))}
      </ul>

      {open && <CaseStudyDrawer project={open} onClose={() => setOpenId(null)} />}
    </section>
  )
}
