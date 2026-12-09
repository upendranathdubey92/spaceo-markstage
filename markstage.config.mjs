import { defineConfig } from '@markstage/astro';
import { options as schemaOptions } from './markstage/page-fields.mjs';

export default defineConfig({
  siteName: 'Space-O Technologies',

  /* The pages collection's field schema (markstage/page-fields.mjs): it tells the page editor which
     kinds of section 'Add section' offers and what each one holds. */
  schema: { keystatic: './markstage/page-fields.mjs', options: schemaOptions },

  /* The header, the footer and the sticky bar are one entry the editor opens on the real page
     (docs/SETTINGS-PAGE.md), so their words are typed where they stand, like any page. */
  settings: {
    collection: 'settings',
    entry: 'site',
    page: '/',
    parts: { header: 'Header', footer: 'Footer', stickyCta: 'Sticky bar' },
  },

  /* Page frames and page types (docs/API-PAGE-TYPES.md). Without a type the editor cannot make a
     page at all: its New sheet needs one to know what the page starts as. A type with no Library
     template starts the page blank, and sections are added in the editor. */
  frames: true,
  pageTypes: {
    key: 'pageType',
    types: [
      {
        id: 'landing',
        label: 'Landing page',
        collections: ['pages'],
        frame: 'full',
      },
      {
        id: 'plain',
        label: 'Plain page',
        collections: ['pages'],
        frame: 'plain',
      },
    ],
  },

  collections: [
    {
      id: 'settings',
      label: 'Site settings',
      format: 'json',
      dir: 'src/content/settings',
      fields: { title: 'name' },
    },
    {
      // the homepage and every other section-built page: one JSON file holding a `sections` list
      id: 'pages',
      label: 'Pages',
      format: 'json',
      dir: 'src/content/pages',
      url: '{uri}',
      frame: 'full',
      fields: { url: 'uri' },
    },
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
      id: 'ratings',
      label: 'Platform ratings',
      format: 'json',
      dir: 'src/content/ratings',
      url: '/#ratings',
    },
    {
      id: 'solutions',
      label: 'Solutions',
      format: 'json',
      dir: 'src/content/solutions',
      url: '/#solutions',
    },
    {
      id: 'whyus',
      label: 'Why us',
      format: 'json',
      dir: 'src/content/whyus',
      url: '/#why-us',
    },
    {
      id: 'awards',
      label: 'Awards',
      format: 'json',
      dir: 'src/content/awards',
      url: '/#awards',
    },
    {
      id: 'industries',
      label: 'Industries',
      format: 'json',
      dir: 'src/content/industries',
      url: '/#sectors',
    },
    {
      id: 'techstack',
      label: 'Tech stack',
      format: 'json',
      dir: 'src/content/techstack',
      url: '/#stack',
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
