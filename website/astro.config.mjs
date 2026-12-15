// @ts-check
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://tldrists.net',
  output: 'static',
  trailingSlash: 'always',
  build: {
    format: 'directory',
  },
})
