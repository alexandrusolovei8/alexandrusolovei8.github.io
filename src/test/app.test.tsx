import { fireEvent, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { App } from '../App'
import { journey, languages, profile, projects } from '../data/profile'
import { LanguageProvider } from '../lib/i18n'
import { FEATURES, INITIAL_INPUTS, predict } from '../lib/model'
import { system } from './setup'

function renderApp() {
  // Same structure as index.html: the drawer makes #root inert.
  document.body.innerHTML = '<div id="root"></div>'
  const user = userEvent.setup()
  render(
    <LanguageProvider>
      <App />
    </LanguageProvider>,
    { container: document.getElementById('root')! },
  )
  return user
}

const cardTitles = () =>
  screen.getAllByRole('article').map((card) => within(card).getByRole('heading', { level: 3 }).textContent)

describe('page', () => {
  it('shows the five projects with their links', () => {
    renderApp()
    expect(cardTitles()).toEqual(projects.map(({ name }) => name))
    for (const project of projects) {
      const card = screen.getByRole('article', { name: project.name })
      const urls = within(card)
        .getAllByRole('link')
        .map((link) => link.getAttribute('href'))
      expect(urls).toEqual([project.demo.url, project.github])
    }
  })

  it('leads with projects and then the journey', () => {
    renderApp()
    const headings = screen.getAllByRole('heading', { level: 2 }).map((node) => node.textContent)
    expect(headings).toEqual(['Projects', 'Research and academic projects', 'Journey', 'Skills', 'Let’s talk'])
  })

  it('links to the contact details', () => {
    renderApp()
    expect(screen.getByRole('link', { name: profile.email })).toHaveAttribute('href', `mailto:${profile.email}`)
    expect(screen.getByRole('link', { name: /linkedin\.com/ })).toHaveAttribute('href', profile.linkedin)
  })

  it('shows every journey entry with its grade and every language', () => {
    renderApp()
    const section = screen.getByRole('region', { name: 'Journey' })
    for (const { title, grade } of journey) {
      expect(within(section).getByRole('heading', { name: title.en })).toBeInTheDocument()
      if (grade) expect(within(section).getByText(grade.en)).toBeInTheDocument()
    }
    expect(within(section).getAllByRole('term').map((node) => node.textContent)).toEqual(
      languages.map(({ name }) => name.en),
    )
  })
})

describe('CV buttons', () => {
  const original = profile.cv
  afterEach(() => {
    profile.cv = original
  })

  it('ask for the CV by email while there is no file', () => {
    profile.cv = null
    renderApp()
    const links = screen.getAllByRole('link', { name: 'Request CV' })
    expect(links).toHaveLength(3)
    for (const link of links) {
      expect(link).toHaveAttribute('href', `mailto:${profile.email}?subject=CV%20Request`)
      expect(link).not.toHaveAttribute('download')
    }
  })

  it('download the file once it is set', () => {
    profile.cv = { en: './cv-en.pdf', es: './cv-es.pdf' }
    renderApp()
    const links = screen.getAllByRole('link', { name: 'Download CV' })
    expect(links).toHaveLength(3)
    for (const link of links) {
      expect(link).toHaveAttribute('href', './cv-en.pdf')
      expect(link).toHaveAttribute('download')
    }
  })
})

describe('filters', () => {
  it.each([
    ['AI & ML', ['HCAI AutoML']],
    ['Full-Stack Web', ['HCAI AutoML', 'Life Dashboard']],
    ['Local-First & PWA', ['PhotoDock', 'Hanzi SRS', 'GymLog']],
  ])('%s shows only its projects', async (name, expected) => {
    const user = renderApp()
    const button = screen.getByRole('button', { name: new RegExp(`^${name}`) })
    await user.click(button)
    expect(cardTitles()).toEqual(expected)
    expect(button).toHaveAttribute('aria-pressed', 'true')

    await user.click(screen.getByRole('button', { name: /^All/ }))
    expect(cardTitles()).toHaveLength(5)
  })
})

describe('case study', () => {
  it.each(projects)('$name opens with every section', async ({ name, caseStudy }) => {
    const user = renderApp()
    await user.click(screen.getByRole('button', { name: `Case study ${name}` }))
    const dialog = screen.getByRole('dialog', { name: `${name} case study` })
    expect(within(dialog).getByText(caseStudy.why.en)).toBeVisible()
    expect(
      within(dialog)
        .getAllByRole('heading', { level: 3 })
        .map((node) => node.textContent),
    ).toEqual(['Why I built it', 'What it does', 'How it fits together', 'Problems worth solving', 'Built with'])
    for (const node of caseStudy.flow) {
      expect(within(dialog).getAllByText(node.name).length).toBeGreaterThan(0)
    }
  })

  it('closes with Escape and returns focus to the button', async () => {
    const user = renderApp()
    const opener = screen.getByRole('button', { name: 'Case study PhotoDock' })
    await user.click(opener)
    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus()
    expect(document.getElementById('root')).toHaveAttribute('inert')

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    expect(document.getElementById('root')).not.toHaveAttribute('inert')
    expect(opener).toHaveFocus()
  })

  it('closes with the backdrop and with the button', async () => {
    const user = renderApp()
    const opener = screen.getByRole('button', { name: 'Case study GymLog' })
    await user.click(opener)
    await user.click(screen.getByTestId('backdrop'))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()

    await user.click(opener)
    await user.click(screen.getByRole('button', { name: 'Close' }))
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('keeps Tab inside the drawer', async () => {
    const user = renderApp()
    await user.click(screen.getByRole('button', { name: 'Case study Hanzi SRS' }))
    const dialog = screen.getByRole('dialog')
    await user.tab({ shift: true })
    expect(within(dialog).getByRole('link', { name: /GitHub/ })).toHaveFocus()
    await user.tab()
    expect(screen.getByRole('button', { name: 'Close' })).toHaveFocus()
  })
})

describe('previews', () => {
  it('switches screens with a click and with the arrow keys', async () => {
    const user = renderApp()
    const tabs = screen.getByRole('tablist', { name: 'Screens of PhotoDock' })
    await user.click(within(tabs).getByRole('tab', { name: 'Map' }))
    expect(screen.getByRole('img', { name: /Offline world map/ })).toBeInTheDocument()
    expect(screen.queryByRole('img', { name: /PhotoDock library/ })).not.toBeInTheDocument()

    await user.keyboard('{ArrowRight}')
    expect(within(tabs).getByRole('tab', { name: 'Library' })).toHaveFocus()
    expect(screen.getByRole('img', { name: /PhotoDock library/ })).toBeInTheDocument()
  })

  it('updates the What-If prediction when an input moves', () => {
    renderApp()
    const before = Math.round(predict(INITIAL_INPUTS).probability * 100)
    const after = Math.round(predict({ ...INITIAL_INPUTS, late: 0 }).probability * 100)
    expect(screen.getByText(`${before}%`)).toBeInTheDocument()
    fireEvent.change(screen.getByRole('slider', { name: 'Late payments' }), { target: { value: '0' } })
    expect(screen.getByText(`${after}%`)).toBeInTheDocument()
    expect(after).toBeGreaterThan(before)
  })

  it('compares both fairness runs', async () => {
    const user = renderApp()
    await user.click(screen.getByRole('tab', { name: 'Fairness' }))
    expect(screen.getByText('19 pp')).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: 'Without “sex”' }))
    expect(screen.getByText('6 pp')).toBeInTheDocument()
  })
})

describe('toy model', () => {
  it('has contributions that add up to the change from the average prediction', () => {
    const average = Object.fromEntries(FEATURES.map((f) => [f.id, f.average])) as typeof INITIAL_INPUTS
    const logOdds = (p: number) => Math.log(p / (1 - p))
    const { probability, contributions } = predict(INITIAL_INPUTS)
    const total = contributions.reduce((sum, { value }) => sum + value, 0)
    expect(logOdds(probability) - logOdds(predict(average).probability)).toBeCloseTo(total, 10)
  })
})

describe('language', () => {
  it('switches the whole page to Spanish and remembers it', async () => {
    const user = renderApp()
    expect(document.documentElement.lang).toBe('en')
    await user.click(screen.getByRole('button', { name: 'ES' }))
    expect(screen.getByRole('heading', { level: 2, name: 'Trayectoria' })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('es')
    expect(document.title).toContain('ingeniero de software')
    expect(localStorage.getItem('lang')).toBe('es')
  })

  it('opens in Spanish from ?lang=es', () => {
    window.history.replaceState(null, '', '/?lang=es')
    renderApp()
    expect(screen.getByRole('heading', { level: 2, name: 'Proyectos' })).toBeInTheDocument()
  })
})

describe('theme', () => {
  beforeEach(() => {
    system.prefersDark = false
  })

  it('starts light, switches to dark and remembers it', async () => {
    const user = renderApp()
    expect(document.documentElement).not.toHaveClass('dark')
    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }))
    expect(document.documentElement).toHaveClass('dark')
    expect(localStorage.getItem('theme')).toBe('dark')
    await user.click(screen.getByRole('button', { name: 'Switch to light mode' }))
    expect(document.documentElement).not.toHaveClass('dark')
  })

  it('follows a dark system until the visitor chooses', () => {
    system.prefersDark = true
    renderApp()
    expect(document.documentElement).toHaveClass('dark')
  })
})
