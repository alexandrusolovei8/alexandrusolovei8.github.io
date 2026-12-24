import { X } from 'lucide-react'
import { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { ui } from '../data/profile'
import type { FlowNode, Project, Text } from '../data/types'
import { useLanguage } from '../lib/i18n'
import { DemoIcon } from './DemoIcon'
import { ExternalLink } from './ExternalLink'
import { GitHubIcon } from './icons'

interface CaseStudyDrawerProps {
  project: Project
  onClose: () => void
}

export function CaseStudyDrawer({ project, onClose }: CaseStudyDrawerProps) {
  const { t } = useLanguage()
  const caseStudyLabel = t(ui.caseStudy).toLowerCase()
  const panel = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const { caseStudy } = project

  // While the drawer is open the page behind it is inert and does not scroll.
  // On close, focus goes back to the button that opened it.
  useEffect(() => {
    const opener = document.activeElement
    const page = document.getElementById('root')
    const { overflow, paddingRight } = document.body.style
    const scrollbar = window.innerWidth - document.documentElement.clientWidth
    closeButton.current?.focus()
    page?.setAttribute('inert', '')
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${scrollbar}px`
    return () => {
      page?.removeAttribute('inert')
      document.body.style.overflow = overflow
      document.body.style.paddingRight = paddingRight
      if (opener instanceof HTMLElement) opener.focus({ preventScroll: true })
    }
  }, [])

  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const keepFocusInside = (event: KeyboardEvent) => {
    if (event.key !== 'Tab') return
    const items = panel.current?.querySelectorAll<HTMLElement>('a[href], button')
    const first = items?.[0]
    const last = items?.[items.length - 1]
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault()
      last?.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first?.focus()
    }
  }

  return createPortal(
    <div data-project={project.id} className="fixed inset-0 z-50">
      <div
        data-testid="backdrop"
        aria-hidden="true"
        onClick={onClose}
        className="backdrop absolute inset-0 bg-black/55"
      />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.name} ${caseStudyLabel}`}
        onKeyDown={keepFocusInside}
        className="drawer absolute inset-y-0 right-0 flex w-full max-w-[46rem] flex-col bg-paper text-ink shadow-2xl"
      >
        <header className="flex items-center gap-4 border-b border-rule bg-stage py-4 pr-3 pl-6 sm:pl-9">
          <h2 className="text-xl font-bold tracking-[-0.02em]">
            {project.name}
            <span className="font-normal text-muted"> {caseStudyLabel}</span>
          </h2>
          <button
            ref={closeButton}
            type="button"
            onClick={onClose}
            aria-label={t(ui.close)}
            className="ml-auto grid size-11 place-items-center rounded-md transition-colors hover:bg-ink/10"
          >
            <X className="size-5" />
          </button>
        </header>

        {/* Focusable so the arrow keys can scroll it. */}
        <div tabIndex={0} className="flex-1 space-y-11 overflow-y-auto overscroll-contain px-6 py-8 focus-visible:-outline-offset-2 sm:px-9">
          <Section title={ui.why}>
            <p className="text-lg leading-relaxed">{t(caseStudy.why)}</p>
          </Section>

          <Section title={ui.what}>
            <ul className="space-y-2.5">
              {caseStudy.what.map((item) => (
                <li key={item.en} className="relative pl-5 leading-relaxed before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-accent">
                  {t(item)}
                </li>
              ))}
            </ul>
          </Section>

          <Section title={ui.architecture}>
            <Flow nodes={caseStudy.flow} />
            {caseStudy.flowNote && (
              <p className="mt-4 text-sm leading-relaxed text-muted">{t(caseStudy.flowNote)}</p>
            )}
          </Section>

          <Section title={ui.challenges}>
            <div className="space-y-6">
              {caseStudy.challenges.map((challenge) => (
                <div key={challenge.title.en}>
                  <h4 className="font-semibold">{t(challenge.title)}</h4>
                  <p className="mt-1.5 leading-relaxed text-muted">{t(challenge.body)}</p>
                </div>
              ))}
            </div>
          </Section>

          <Section title={ui.stack}>
            <ul className="flex flex-wrap gap-1.5">
              {caseStudy.stack.map((item) => (
                <li key={item} className="rounded border border-rule bg-surface px-2 py-1 font-mono text-xs">
                  {item}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <footer className="flex flex-wrap gap-2 border-t border-rule px-6 py-4 sm:px-9">
          <ExternalLink href={project.demo.url} className="button button-accent">
            <DemoIcon kind={project.demo.kind} />
            {t(project.demo.label)}
          </ExternalLink>
          <ExternalLink href={project.github} className="button">
            <GitHubIcon />
            GitHub
          </ExternalLink>
        </footer>
      </div>
    </div>,
    document.body,
  )
}

function Section({ title, children }: { title: Text; children: ReactNode }) {
  const { t } = useLanguage()
  return (
    <section>
      <h3 className="mb-4 text-lg font-bold tracking-tight text-accent">{t(title)}</h3>
      {children}
    </section>
  )
}

/** The path of the data, top to bottom. The label on each connector says what travels. */
function Flow({ nodes }: { nodes: FlowNode[] }) {
  const { t } = useLanguage()
  return (
    <ol>
      {nodes.map((node) => (
        <li key={node.name}>
          <div className="grid gap-x-4 rounded-lg border border-rule bg-surface px-4 py-3 sm:grid-cols-[11rem_1fr] sm:items-baseline">
            <span className="font-mono text-sm font-semibold">{node.name}</span>
            <span className="text-sm text-muted">{t(node.role)}</span>
          </div>
          {node.link && (
            <div className="flex items-center gap-3 pl-6">
              <svg viewBox="0 0 10 36" aria-hidden="true" className="h-9 w-2.5 shrink-0 text-accent">
                <path d="M5 0v33M1.500 29 5 34l3.500-5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              <span className="font-mono text-xs text-accent">{t(node.link)}</span>
            </div>
          )}
        </li>
      ))}
    </ol>
  )
}
