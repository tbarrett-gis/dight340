import { defineConfig } from "vite";

// base: './' makes the built page use relative paths (./assets/…),
// so it works from a GitHub Pages subfolder, not just the site root.
// Vitest reads this same file, so tests need no separate config.
export default defineConfig({
  base: "./",
});
