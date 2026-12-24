import { useState } from 'react'
import { ui } from '../data/profile'
import type { Project } from '../data/types'
import { useLanguage } from '../lib/i18n'
import { Laptop, Phone } from './Devices'
import { Tabs } from './Tabs'
import { WhatIfPreview } from './WhatIfPreview'

export function ProjectPreview({ project }: { project: Project }) {
  const { t } = useLanguage()
  const [selected, setSelected] = useState(0)
  const { preview } = project
  if (preview.kind === 'what-if') return <WhatIfPreview project={project} />

  const size = preview.kind === 'laptop' ? { width: 1280, height: 800 } : { width: 585, height: 1266 }
  // Every screen stays mounted: switching is instant and never shows an empty frame.
  const images = (
    <div className="relative" style={{ aspectRatio: `${size.width} / ${size.height}` }}>
      {preview.screens.map((screen, index) => (
        <img
          key={screen.src}
          src={`previews/${screen.src}`}
          alt={t(screen.alt)}
          {...size}
          loading="lazy"
          decoding="async"
          aria-hidden={index !== selected}
          className={`absolute inset-0 size-full transition-opacity duration-200 ${index === selected ? '' : 'opacity-0'}`}
        />
      ))}
    </div>
  )

  return (
    <Tabs
      id={project.id}
      label={`${t(ui.screensOf)} ${project.name}`}
      tabs={preview.screens.map((screen) => t(screen.tab))}
      selected={selected}
      onSelect={setSelected}
      caption={t(preview.caption)}
    >
      {preview.kind === 'laptop' ? (
        <Laptop title={project.name}>{images}</Laptop>
      ) : (
        <Phone statusBar={preview.statusBar}>{images}</Phone>
      )}
    </Tabs>
  )
}
