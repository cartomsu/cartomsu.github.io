import path from 'path'
import { fileURLToPath } from 'url'

import { defineConfig } from 'astro/config'

import mdx from '@astrojs/mdx'
import partytown from '@astrojs/partytown'
import sitemap from '@astrojs/sitemap'
import tailwind from '@astrojs/tailwind'
import type { AstroIntegration } from 'astro'
import compress from 'astro-compress'
import icon from 'astro-icon'

import astrowind from './vendor/integration'

import { lazyImagesRehypePlugin, readingTimeRemarkPlugin, responsiveTablesRehypePlugin } from './src/utils/frontmatter'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

const hasExternalScripts = false
const whenExternalScripts = (items: (() => AstroIntegration) | (() => AstroIntegration)[] = []) =>
  hasExternalScripts ? (Array.isArray(items) ? items.map((item) => item()) : [items()]) : []

export default defineConfig({
  output: 'static',
  base: '/',

  redirects: {
    '/retired/semin': '/memorial/semin',
    '/retired/bozhilina': '/memorial/bozhilina',
    '/retired/gedymin': '/memorial/gedymin',
    '/retired/kusov': '/memorial/kusov',
    '/retired/novakovskii': '/memorial/novakovskii',
    '/retired/salischev': '/memorial/salischev',
    '/retired/serapinas': '/memorial/serapinas',
    '/retired/serbenuk': '/memorial/serbenuk',
    '/retired/shaforostov': '/memorial/shaforostov',
    '/retired/sventek': '/memorial/sventek',
    '/retired/zarutskaya': '/memorial/zarutskaya',
  },

  integrations: [
    tailwind({
      applyBaseStyles: false,
    }),
    sitemap(),
    mdx(),
    icon({
      include: {
        tabler: ['*'],
        'flat-color-icons': [
          'automotive',
          'binoculars',
          'radar-plot',
          'circuit',
          'collect',
          'calculator',
          'template',
          'gallery',
          'approval',
          'document',
          'advertising',
          'currency-exchange',
          'voice-presentation',
          'business-contact',
          'database',
        ],
      },
    }),

    ...whenExternalScripts(() =>
      partytown({
        config: { forward: ['dataLayer.push'] },
      })
    ),

    compress({
      CSS: true,
      HTML: {
        'html-minifier-terser': {
          removeAttributeQuotes: false,
        },
      },
      Image: false,
      JavaScript: true,
      SVG: false,
      Logger: 1,
    }),

    astrowind({
      config: './src/config.yaml',
    }),
  ],

  image: {
    domains: ['cdn.pixabay.com'],
  },

  markdown: {
    remarkPlugins: [readingTimeRemarkPlugin],
    rehypePlugins: [responsiveTablesRehypePlugin, lazyImagesRehypePlugin],
  },

  vite: {
    resolve: {
      alias: {
        '~': path.resolve(__dirname, './src'),
      },
    },
  },
})
