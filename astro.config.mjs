// @ts-check
import { defineConfig } from 'astro/config'
import sitemap from '@astrojs/sitemap'
import react from '@astrojs/react'

// https://astro.build/config
export default defineConfig({
  site: 'https://deerlakeswebdesigns.com/',
  integrations: [
    react(),
    sitemap(),
  ],
  vite: {
    build: {
      // Vite 8 minifies CSS with Lightning CSS, which by default rewrites
      // media queries to range syntax, like (width>=768px). Safari before
      // 16.4 ignores those, so the tablet and desktop layouts would not
      // apply there. These targets keep the min-width and max-width form.
      cssTarget: ['chrome87', 'edge88', 'firefox78', 'safari14'],
    },
  },
})
