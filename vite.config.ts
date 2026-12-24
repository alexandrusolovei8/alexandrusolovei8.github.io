import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import type { Plugin } from 'vite'
import { defineConfig } from 'vitest/config'

/** Fonts used above the fold. Preloading them keeps the text from moving when they arrive. */
const PRELOADED = /(plus-jakarta-sans-latin-wght|instrument-serif-latin-400|jetbrains-mono-latin-wght).*\.woff2$/

function preloadFonts(): Plugin {
  return {
    name: 'preload-fonts',
    apply: 'build',
    transformIndexHtml: {
      order: 'post',
      handler: (_html, { bundle }) =>
        Object.keys(bundle ?? {})
          .filter((file) => PRELOADED.test(file))
          .map((file) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `./${file}`, crossorigin: '' },
            injectTo: 'head-prepend',
          })),
    },
  }
}

export default defineConfig({
  // Relative URLs: the same build works on a domain root or in a subfolder (GitHub Pages).
  base: './',
  plugins: [react(), tailwindcss(), preloadFonts()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
})
