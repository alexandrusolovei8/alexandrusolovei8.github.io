export type Lang = 'en' | 'es'

/** Every visible string exists in both languages. The compiler enforces it. */
export type Text = Record<Lang, string>

export type Category = 'ai' | 'fullstack' | 'local'

export type ProjectId = 'hcai-automl' | 'photo-dock' | 'life-dashboard' | 'hanzi-srs' | 'my-gym'

export interface Screen {
  /** File in public/previews/. */
  src: string
  tab: Text
  alt: Text
}

export type Preview =
  /** The interactive What-If and fairness miniature (src/components/WhatIfPreview.tsx). */
  | { kind: 'what-if' }
  /** Real screenshots in a laptop frame. */
  | { kind: 'laptop'; screens: Screen[]; caption: Text }
  /** Real screenshots in a phone frame. `statusBar` matches the top colour of the app. */
  | {
      kind: 'phone'
      screens: Screen[]
      statusBar: { background: string; color: string }
      caption: Text
    }

export interface Metric {
  value: Text
  label: Text
}

export interface FlowNode {
  name: string
  role: Text
  /** What travels to the next node. Leave it out on the last one. */
  link?: Text
}

export interface CaseStudy {
  why: Text
  what: Text[]
  flow: FlowNode[]
  /** Shown under the diagram: side services that are not on the main path. */
  flowNote?: Text
  challenges: { title: Text; body: Text }[]
  stack: string[]
}

export interface Project {
  id: ProjectId
  name: string
  flagship: boolean
  categories: Category[]
  summary: Text
  preview: Preview
  metrics: [Metric, Metric, Metric]
  demo: { label: Text; url: string; kind: 'live' | 'download' | 'docs'; note?: Text }
  github: string
  caseStudy: CaseStudy
}

export interface ResearchItem {
  title: Text
  body: Text
  tags: Text[]
  /** Leave it out for private work. */
  url?: string
  status: Text
}

export interface JourneyEntry {
  /** Leave it out when the dates are not public. */
  period?: Text
  place: Text
  title: Text
  institution: Text
  grade?: Text
  highlights: Text[]
}

export interface Language {
  name: Text
  level: Text
  /** Who certified the level. */
  certificate?: Text
}

export interface SkillColumn {
  title: Text
  items: (string | Text)[]
}
