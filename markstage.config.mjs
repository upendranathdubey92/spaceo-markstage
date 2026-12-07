import { defineConfig } from '@markstage/astro';

export default defineConfig({
  siteName: 'Space-O Technologies',

  collections: [
    {
      id: 'faq',
      label: 'FAQ',
      format: 'json',
      dir: 'src/content/faq',
      url: '/#faq',
    },
    {
      id: 'services',
      label: 'Services',
      format: 'json',
      dir: 'src/content/services',
      url: '/services/{id}/',
    },
    {
      id: 'casestudies',
      label: 'Case studies',
      format: 'json',
      dir: 'src/content/casestudies',
      url: '/#work',
    },
    {
      // the id `navigation` is special: it gives the editor a Site menus screen
      id: 'navigation',
      label: 'Site menus',
      format: 'json',
      dir: 'src/content/navigation',
    },
  ],

  // our dark mode is a data- attribute on <html>, so the editor can preview it
  themes: {
    dark: { attr: 'data-theme', value: 'dark' },
  },
});
