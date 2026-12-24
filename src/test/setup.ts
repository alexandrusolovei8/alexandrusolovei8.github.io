import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, beforeEach } from 'vitest'

// jsdom has no media queries. Tests set `systemPrefersDark` to simulate one.
export const system = { prefersDark: false }

beforeEach(() => {
  system.prefersDark = false
  localStorage.clear()
  document.documentElement.className = ''
  window.history.replaceState(null, '', '/')
  window.matchMedia = (query: string) =>
    ({
      matches: query.includes('dark') && system.prefersDark,
      media: query,
      addEventListener: () => {},
      removeEventListener: () => {},
    }) as unknown as MediaQueryList
})

afterEach(cleanup)
