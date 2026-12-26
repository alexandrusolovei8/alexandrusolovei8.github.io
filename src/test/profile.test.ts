import { existsSync, readdirSync } from 'node:fs'
import { join } from 'node:path'
import { describe, expect, it } from 'vitest'
import * as content from '../data/profile'
import type { Text } from '../data/types'

const { filters, journey, profile, projects, research, skills } = content

/** Every { en, es } pair in the file, with its path. */
function collectTexts(value: unknown, path: string): { path: string; text: Text }[] {
  if (value === null || typeof value !== 'object') return []
  if ('en' in value || 'es' in value) return [{ path, text: value as Text }]
  return Object.entries(value).flatMap(([key, child]) => collectTexts(child, `${path}.${key}`))
}

const texts = collectTexts(content, 'content')

describe('translations', () => {
  it('finds the whole site', () => {
    expect(texts.length).toBeGreaterThan(200)
  })

  it.each(texts)('$path has English and Spanish', ({ text }) => {
    expect(text.en.trim()).not.toBe('')
    expect(text.es.trim()).not.toBe('')
  })

  it('translates every sentence instead of repeating the English', () => {
    const repeated = texts.filter(({ text }) => text.en.split(' ').length > 5 && text.en === text.es)
    expect(repeated).toEqual([])
  })

  it('has no template text left', () => {
    expect(JSON.stringify(content)).not.toMatch(/"[^"]*\[[^\]"]+\][^"]*"/)
  })
})

describe('projects', () => {
  it('has the five projects, flagships first', () => {
    expect(projects.map(({ id }) => id)).toEqual([
      'hcai-automl',
      'photo-dock',
      'life-dashboard',
      'hanzi-srs',
      'my-gym',
    ])
    expect(projects.map(({ flagship }) => flagship)).toEqual([true, true, false, false, false])
  })

  it.each(projects)('$name has a complete case study', ({ caseStudy, metrics }) => {
    expect(metrics).toHaveLength(3)
    expect(caseStudy.what.length).toBeGreaterThanOrEqual(3)
    expect(caseStudy.flow.length).toBeGreaterThanOrEqual(3)
    expect(caseStudy.challenges.length).toBeGreaterThanOrEqual(2)
    expect(caseStudy.stack.length).toBeGreaterThanOrEqual(5)
    // Every node says what it passes on, except the last one.
    expect(caseStudy.flow.map(({ link }) => link !== undefined)).toEqual(
      caseStudy.flow.map((_, index) => index < caseStudy.flow.length - 1),
    )
  })

  it.each(projects)('$name has preview images that exist', ({ preview }) => {
    if (preview.kind === 'what-if') return
    expect(preview.screens.length).toBeGreaterThanOrEqual(3)
    for (const { src } of preview.screens) {
      expect(existsSync(join('public/previews', src)), src).toBe(true)
    }
  })

  it('gives every filter at least one project', () => {
    for (const { id } of filters) {
      if (id === 'all') continue
      expect(projects.some(({ categories }) => categories.includes(id)), id).toBe(true)
    }
  })
})

describe('links', () => {
  it('points to the published demos', () => {
    expect(Object.fromEntries(projects.map(({ id, demo }) => [id, demo.url]))).toEqual({
      'hcai-automl': 'https://github.com/alexandrusolovei8/hcai-automl#run-with-docker-one-command',
      'photo-dock': 'https://github.com/alexandrusolovei8/photo-dock/releases/latest',
      'life-dashboard': 'https://life-dashboard-2k0lsd.amplify.app/demo',
      'hanzi-srs': 'https://alexandrusolovei8.github.io/hanzi-srs/',
      'my-gym': 'https://my-gym.amplify.app/?demo=1',
    })
  })

  it('uses valid https URLs', () => {
    const urls = [
      profile.github,
      profile.linkedin,
      ...projects.flatMap(({ github, demo }) => [github, demo.url]),
      ...research.flatMap(({ url }) => url ?? []),
    ]
    for (const url of urls) expect(new URL(url).protocol, url).toBe('https:')
  })

  it('publishes exactly the CV files that the buttons link to', () => {
    // Everything in public/ goes online, so a PDF left there by accident fails here.
    const linked = [...new Set(Object.values(profile.cv ?? {}))].map((file) => file.replace(/^\.\//, ''))
    const pdfs = readdirSync('public', { recursive: true }).filter((file) => /\.pdf$/i.test(String(file)))
    expect(pdfs.sort()).toEqual(linked.sort())
  })
})

describe('journey and skills', () => {
  it('has one to three highlights per entry', () => {
    expect(journey.length).toBeGreaterThanOrEqual(3)
    for (const { highlights } of journey) {
      expect(highlights.length).toBeGreaterThanOrEqual(1)
      expect(highlights.length).toBeLessThanOrEqual(3)
    }
  })

  it('lists higher education and work, newest first, starting with the master’s', () => {
    expect(journey.map(({ title }) => title.en)).toEqual([
      'M.Sc. in Computer Science and Technology',
      'Frontend Developer Intern (Angular)',
      'B.Sc. in Computer Engineering',
      'Erasmus+ Exchange, Computer Science',
    ])
  })

  it('has four skill columns', () => {
    expect(skills).toHaveLength(4)
  })
})
