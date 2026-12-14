// @ts-check
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';

// https://astro.build/config
// The deploy workflow adds --site and --base, so they aren't set here.
export default defineConfig({
  integrations: [svelte()],
  // Makes several sizes of every picture, so phones download small ones.
  image: { layout: 'constrained' },
});
