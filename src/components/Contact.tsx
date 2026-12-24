import { Mail } from 'lucide-react'
import type { ReactNode } from 'react'
import { profile, ui } from '../data/profile'
import { useLanguage } from '../lib/i18n'
import { CvLink } from './CvLink'
import { ExternalLink } from './ExternalLink'
import { GitHubIcon, LinkedInIcon } from './icons'

/** "https://www.linkedin.com/in/name/" is easier to read as "linkedin.com/in/name". */
const readable = (url: string) => url.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')

export function Contact() {
  const { t } = useLanguage()
  const linkStyle = 'wrap-anywhere underline decoration-control underline-offset-4 hover:decoration-ink'
  return (
    <footer id="contact" className="border-t border-rule bg-surface">
      <div className="wrap grid gap-12 py-20 lg:grid-cols-2 lg:gap-20 lg:py-28">
        <div>
          <h2 className="text-4xl font-bold tracking-[-0.03em] sm:text-5xl">{t(ui.contactTitle)}</h2>
          <p className="mt-4 max-w-[32rem] text-lg leading-relaxed text-muted">{t(ui.contactBody)}</p>
          <CvLink className="button button-primary mt-8" />
        </div>

        <dl className="divide-y divide-rule self-start border-y border-rule">
          <Row icon={<Mail className="size-4" aria-hidden="true" />} label={t(ui.email)}>
            <a href={`mailto:${profile.email}`} className={linkStyle}>
              {profile.email}
            </a>
          </Row>
          <Row icon={<LinkedInIcon />} label="LinkedIn">
            <ExternalLink href={profile.linkedin} className={linkStyle}>
              {readable(profile.linkedin)}
            </ExternalLink>
          </Row>
          <Row icon={<GitHubIcon />} label="GitHub">
            <ExternalLink href={profile.github} className={linkStyle}>
              {readable(profile.github)}
            </ExternalLink>
          </Row>
        </dl>
      </div>

      <div className="border-t border-rule">
        <div className="wrap py-8 text-sm text-muted">
          <p className="max-w-[46rem]">{t(ui.colophon)}</p>
          <p className="mt-2">
            © {new Date().getFullYear()} {profile.name}
          </p>
        </div>
      </div>
    </footer>
  )
}

function Row({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[5.75rem_1fr] items-baseline gap-4 sm:grid-cols-[7rem_1fr] py-5">
      <dt className="flex items-center gap-2.5 text-sm text-muted">
        {icon}
        {label}
      </dt>
      <dd className="font-medium">{children}</dd>
    </div>
  )
}
