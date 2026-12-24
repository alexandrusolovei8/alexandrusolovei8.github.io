import { useRef, type KeyboardEvent, type ReactNode } from 'react'

interface TabsProps {
  /** Unique on the page; links each tab with its panel. */
  id: string
  label: string
  tabs: string[]
  selected: number
  onSelect: (index: number) => void
  children: ReactNode
  /** Drawn under the tabs. */
  caption: string
}

/** A preview (the panel) with its screen switcher under it. Arrow keys move between tabs. */
export function Tabs({ id, label, tabs, selected, onSelect, children, caption }: TabsProps) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([])

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (selected + step + tabs.length) % tabs.length
    onSelect(next)
    buttons.current[next]?.focus()
  }

  return (
    <div className="flex h-full flex-col">
      <div
        role="tabpanel"
        id={`${id}-panel`}
        aria-labelledby={`${id}-tab-${selected}`}
        className="grid flex-1 place-items-center"
      >
        {children}
      </div>
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="mt-5 flex flex-wrap justify-center gap-1"
      >
        {tabs.map((tab, index) => (
          <button
            key={tab}
            ref={(node) => {
              buttons.current[index] = node
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel`}
            aria-selected={index === selected}
            tabIndex={index === selected ? 0 : -1}
            onClick={() => onSelect(index)}
            className="min-h-9 rounded-md px-3 text-[0.8125rem] font-medium text-muted transition-colors hover:text-ink aria-selected:bg-surface aria-selected:font-semibold aria-selected:text-ink"
          >
            {tab}
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-xs text-muted">{caption}</p>
    </div>
  )
}
