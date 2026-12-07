// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import markstage from '@markstage/astro';

export default defineConfig({
  site: 'https://www.spaceotechnologies.com',
  integrations: [markstage()],
  vite: { plugins: [tailwindcss()] },
});
