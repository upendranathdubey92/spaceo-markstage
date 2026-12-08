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
      id: 'offices',
      label: 'Offices',
      format: 'json',
      dir: 'src/content/offices',
    },
    {
      // the id `navigation` is special: it gives the editor a Site menus screen
      id: 'navigation',
      label: 'Site menus',
      format: 'json',
      dir: 'src/content/navigation',
    },
  ],

  /* The site's contact form posts to /markstage/forms/contact and lands in the
     editor's Messages inbox. Fields mirror the live site's own form. */
  forms: {
    contact: {
      label: 'Contact',
      fields: {
        name: { label: 'Name', required: true, max: 100 },
        email: { label: 'Email', type: 'email', required: true },
        phone: { label: 'Phone', type: 'tel', required: true },
        budget: { label: 'Budget', max: 40 },
        brief: { label: 'Brief about the project', type: 'textarea', required: true, min: 14 },
      },
      meta: { page: 'pageUrl', referrer: 'referrerURL' },
      honeypot: 'hp_website',
      started: 'started',
      thanks: '/thank-you/',
    },
  },

  /* the office list the contact page and footer read */
  collections_note: undefined,

  // our dark mode is a data- attribute on <html>, so the editor can preview it
  themes: {
    dark: { attr: 'data-theme', value: 'dark' },
  },
});
