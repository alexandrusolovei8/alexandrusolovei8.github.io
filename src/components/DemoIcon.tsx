import { Download, Play, Terminal } from 'lucide-react'
import type { Project } from '../data/types'

const ICONS = { live: Play, download: Download, docs: Terminal }

export function DemoIcon({ kind }: { kind: Project['demo']['kind'] }) {
  const Icon = ICONS[kind]
  return <Icon className="size-4" aria-hidden="true" />
}
