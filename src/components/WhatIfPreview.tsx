import { useId, useState, type CSSProperties } from 'react'
import { ui, whatIf } from '../data/profile'
import type { Project } from '../data/types'
import { useLanguage } from '../lib/i18n'
import { FEATURES, INITIAL_INPUTS, predict, type FeatureId } from '../lib/model'
import { Laptop } from './Devices'
import { Tabs } from './Tabs'

export function WhatIfPreview({ project }: { project: Project }) {
  const { t } = useLanguage()
  const [selected, setSelected] = useState(0)
  return (
    <Tabs
      id={project.id}
      label={`${t(ui.screensOf)} ${project.name}`}
      tabs={[t(whatIf.tabs.simulate), t(whatIf.tabs.fairness)]}
      selected={selected}
      onSelect={setSelected}
      caption={t(whatIf.caption)}
    >
      <Laptop title="localhost:8080">
        <div className="grid min-h-[17.5rem] p-4 text-left sm:aspect-[16/10] sm:min-h-0 sm:p-5">
          {selected === 0 ? <Simulator /> : <Fairness />}
        </div>
      </Laptop>
    </Tabs>
  )
}

function Simulator() {
  const { t, lang } = useLanguage()
  const id = useId()
  const [inputs, setInputs] = useState(INITIAL_INPUTS)
  const { probability, contributions } = predict(inputs)
  const percent = Math.round(probability * 100)
  // Bars are scaled to the strongest driver, but small pushes still look small.
  const longest = Math.max(1, ...contributions.map(({ value }) => Math.abs(value)))

  const format = (feature: FeatureId, value: number) =>
    feature === 'income' || feature === 'amount'
      ? new Intl.NumberFormat(lang === 'es' ? 'es-ES' : 'en-IE', {
          style: 'currency',
          currency: 'EUR',
          maximumFractionDigits: 0,
          useGrouping: 'always',
        }).format(value)
      : String(value)

  return (
    <div className="grid content-center gap-x-6 gap-y-4 sm:grid-cols-[1fr_1.3fr]">
      <div className="grid content-center gap-1.5">
        {FEATURES.map((feature) => {
          const value = inputs[feature.id]
          const fill = ((value - feature.min) / (feature.max - feature.min)) * 100
          return (
            <div key={feature.id}>
              <div className="flex justify-between gap-2 text-xs">
                <label htmlFor={`${id}-${feature.id}`} className="font-medium">
                  {t(whatIf.fields[feature.id])}
                </label>
                <span className="font-mono text-muted">{format(feature.id, value)}</span>
              </div>
              <input
                id={`${id}-${feature.id}`}
                type="range"
                className="slider block"
                style={{ '--fill': `${fill}%` } as CSSProperties}
                min={feature.min}
                max={feature.max}
                step={feature.step}
                value={value}
                aria-valuetext={format(feature.id, value)}
                onChange={(event) =>
                  setInputs((current) => ({ ...current, [feature.id]: Number(event.target.value) }))
                }
              />
            </div>
          )
        })}
      </div>

      <div className="grid content-center sm:border-l sm:border-rule sm:pl-6">
        <p className="text-xs font-medium">{t(whatIf.question)}</p>
        <output className="mt-1 block">
          <span className="font-mono text-4xl font-semibold tracking-tighter text-accent tabular-nums">
            {percent}%
          </span>
          <span className="block text-xs text-muted">
            {t(whatIf.probability)}
          </span>
        </output>

        <p className="mt-4 text-xs font-medium">{t(whatIf.drivers)} (SHAP)</p>
        <ul className="mt-2 grid gap-1.5">
          {contributions.map(({ id: feature, value }) => {
            const width = (Math.abs(value) / longest) * 50
            const positive = value >= 0
            return (
              <li key={feature} className="grid grid-cols-[5.75rem_1fr_2.5rem] items-center gap-2 text-[0.6875rem]">
                <span className="truncate text-muted">{t(whatIf.fields[feature])}</span>
                <span className="relative h-2.5">
                  <span className="absolute inset-y-[-2px] left-1/2 w-px bg-control" />
                  <span
                    className={`absolute inset-y-0 transition-[width] duration-150 ${
                      positive ? 'left-1/2 rounded-r-sm bg-accent' : 'right-1/2 rounded-l-sm bg-[#c2603f]'
                    }`}
                    style={{ width: `${width}%` }}
                  />
                </span>
                <span className="text-right font-mono tabular-nums">
                  {positive ? '+' : '−'}
                  {Math.abs(value).toFixed(2)}
                </span>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

const RUNS = {
  baseline: { men: 71, women: 52, accuracy: 78 },
  retrained: { men: 66, women: 60, accuracy: 77 },
}

function Fairness() {
  const { t } = useLanguage()
  const [run, setRun] = useState<keyof typeof RUNS>('baseline')
  const result = RUNS[run]
  const groups = [
    { label: whatIf.men, value: result.men },
    { label: whatIf.women, value: result.women },
  ]
  return (
    <div className="grid content-center gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm font-semibold">{t(whatIf.fairnessQuestion)}</p>
        <div className="flex rounded-md border border-rule p-0.5">
          {(Object.keys(RUNS) as (keyof typeof RUNS)[]).map((key) => (
            <button
              key={key}
              type="button"
              aria-pressed={run === key}
              onClick={() => setRun(key)}
              className="min-h-7 rounded px-2.5 text-xs font-medium text-muted transition-colors aria-pressed:bg-accent aria-pressed:text-surface"
            >
              {t(whatIf[key])}
            </button>
          ))}
        </div>
      </div>
      <ul className="grid gap-2.5">
        {groups.map(({ label, value }) => (
          <li key={label.en} className="grid grid-cols-[4.25rem_1fr_2.75rem] items-center gap-3 text-xs">
            <span>{t(label)}</span>
            <span className="h-5 rounded-sm bg-rule/60">
              <span
                className="block h-full rounded-sm bg-accent transition-[width] duration-300"
                style={{ width: `${value}%` }}
              />
            </span>
            <span className="text-right font-mono tabular-nums">{value}%</span>
          </li>
        ))}
      </ul>
      <div aria-live="polite" className="flex flex-wrap items-baseline gap-x-6 gap-y-1 border-t border-rule pt-3 text-xs">
        <p>
          <strong className="font-mono text-xl font-semibold text-accent">{result.men - result.women} pp</strong>{' '}
          {t(whatIf.gap)}
        </p>
        <p>
          <strong className="font-mono text-xl font-semibold">{result.accuracy}%</strong>{' '}
          {t(whatIf.accuracy).toLowerCase()}
        </p>
        <p className="basis-full text-muted">
          {t(run === 'baseline' ? whatIf.verdictBaseline : whatIf.verdictRetrained)}
        </p>
      </div>
    </div>
  )
}
