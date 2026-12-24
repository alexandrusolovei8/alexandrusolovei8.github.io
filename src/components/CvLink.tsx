import { Download, Mail } from 'lucide-react'
import { profile, ui } from '../data/profile'
import { useLanguage } from '../lib/i18n'

/** Downloads the CV, or opens an email that asks for it while `profile.cv` is not set. */
export function CvLink({ className, compact = false }: { className: string; compact?: boolean }) {
  const { t } = useLanguage()
  const Icon = profile.cv ? Download : Mail
  const label = t(profile.cv ? ui.downloadCv : ui.requestCv)
  const href = profile.cv
    ? t(profile.cv)
    : `mailto:${profile.email}?subject=${encodeURIComponent(t(ui.requestCvSubject))}`
  return (
    <a href={href} download={profile.cv ? true : undefined} aria-label={label} className={className}>
      <Icon className="size-4" aria-hidden="true" />
      <span className={compact ? 'max-sm:hidden' : undefined}>{label}</span>
    </a>
  )
}
