import type { ReactNode } from 'react'

/** A laptop: dark bezel, 16:10 screen and a base wider than the lid. */
export function Laptop({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="w-full max-w-[36rem] transition-transform duration-300 group-hover/card:-translate-y-1">
      <div className="mx-auto w-[92%] rounded-t-[0.875rem] bg-[#15171c] p-[0.4375rem] pb-2.5 shadow-[0_24px_48px_-24px_rgb(17_19_24/0.55)] ring-1 ring-black/40 dark:ring-white/15">
        <div className="overflow-hidden rounded-[0.5rem] bg-surface">
          <div
            aria-hidden="true"
            className="flex h-6 items-center gap-1.5 border-b border-black/10 bg-[#e9e8e5] px-2.5 dark:border-white/10 dark:bg-[#23262d]"
          >
            <span className="size-2 rounded-full bg-[#ec6a5e]" />
            <span className="size-2 rounded-full bg-[#f4bf4f]" />
            <span className="size-2 rounded-full bg-[#61c554]" />
            <span className="mx-auto pr-9 font-mono text-[0.625rem] text-[#5c5f66] dark:text-[#a1a5b0]">
              {title}
            </span>
          </div>
          {children}
        </div>
      </div>
      <div
        aria-hidden="true"
        className="relative h-2.5 rounded-b-xl bg-linear-to-b from-[#d3d4d7] to-[#a3a5aa] dark:from-[#4b4f59] dark:to-[#2c2f37]"
      >
        <span className="absolute inset-x-0 top-0 mx-auto h-1 w-[14%] rounded-b-md bg-black/20" />
      </div>
    </div>
  )
}

interface PhoneProps {
  statusBar: { background: string; color: string }
  children: ReactNode
}

/** A phone with a status bar in the colour of the app, because the captures have none. */
export function Phone({ statusBar, children }: PhoneProps) {
  return (
    <div className="w-[13.5rem] rounded-[2.25rem] bg-[#15171c] p-[0.4375rem] shadow-[0_24px_48px_-20px_rgb(17_19_24/0.55)] ring-1 ring-black/40 transition-transform duration-300 group-hover/card:-translate-y-1 dark:ring-white/20">
      <div className="overflow-hidden rounded-[1.8125rem]" style={{ background: statusBar.background }}>
        <div
          aria-hidden="true"
          className="relative flex h-7 items-center justify-between px-5 text-[0.625rem] font-semibold"
          style={{ color: statusBar.color }}
        >
          9:41
          <span className="absolute inset-x-0 top-1.5 mx-auto h-4 w-[3.75rem] rounded-full bg-black" />
          <span className="h-2 w-4 rounded-[0.1875rem] border border-current p-px">
            <span className="block h-full w-3/4 rounded-[1px] bg-current" />
          </span>
        </div>
        {children}
      </div>
    </div>
  )
}
