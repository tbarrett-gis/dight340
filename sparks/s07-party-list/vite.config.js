import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

// base: './' makes the built page use relative paths (./assets/…),
// so it works from a GitHub Pages subfolder, not just the site root.
export default defineConfig({
  base: './',
  plugins: [svelte()],
})
