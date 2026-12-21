import { defineConfig } from 'astro/config';

// GitHub Pages serves project repos at https://<user>.github.io/<repo>/
// The deploy workflow passes SITE and REPO automatically; locally these are empty.
const repo = process.env.REPO || '';
const isUserSite = repo.endsWith('.github.io'); // repo named <user>.github.io lives at the root

export default defineConfig({
  site: process.env.SITE || undefined,
  base: repo && !isUserSite ? `/${repo}` : '/',
});
