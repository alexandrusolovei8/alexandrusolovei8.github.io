import type { ReactNode } from 'react'
import { ui } from '../data/profile'
import { useLanguage } from '../lib/i18n'

interface ExternalLinkProps {
  href: string
  className?: string
  /** Names the target for screen readers when the visible text repeats ("GitHub"). */
  context?: string
  children: ReactNode
}

export function ExternalLink({ href, className, context, children }: ExternalLinkProps) {
  const { t } = useLanguage()
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
      <span className="sr-only">
        {context && ` ${context}`} {t(ui.opensNewTab)}
      </span>
    </a>
  )
}
