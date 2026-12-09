// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import markstage from '@markstage/astro';

export default defineConfig({
  site: 'https://www.spaceotechnologies.com',
  integrations: [markstage()],
  vite: {
    plugins: [tailwindcss()],
    // the read-only WordPress clone (373 MB, 20,633 files) and the media archive sit in the
    // project root, where the dev server would otherwise watch them
    server: { watch: { ignored: ['**/_reference/**', '**/_media-archive/**'] } },
  },
});
