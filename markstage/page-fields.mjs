// The field schema of the `pages` collection, in the shape Markstage reads (markstage.config.mjs:
// `schema`). It tells the page editor what a page is made of: which kinds of section "Add section"
// offers, and what each one holds. It must say the same as src/lib/schema/sections.ts, which is what
// the build accepts.

const text = (label) => ({ kind: 'form', label, defaultValue: () => '', validate: (v) => v });
const number = (label) => ({ kind: 'form', label, defaultValue: () => null, validate: (v) => v });
const checkbox = (label, d = false) => ({ kind: 'form', label, defaultValue: () => d });
const select = (label, options, d) => ({ kind: 'form', label, options, defaultValue: () => d });
const ignored = () => ({ kind: 'form', label: 'Ignored', defaultValue: () => ({ value: undefined }) });
const object = (fields, label) => ({ kind: 'object', fields, label });
const array = (element, label) => ({ kind: 'array', element, label });
const conditional = (discriminant, values) => ({ kind: 'conditional', discriminant, values });

const button = () =>
  object(
    {
      text: text('Text'),
      href: text('Address'),
      variant: select('Style', [{ label: 'Red', value: 'primary' }, { label: 'Outline', value: 'ghost' }], 'primary'),
      arrow: checkbox('Show the arrow', true),
    },
    'Button',
  );

const link = () => object({ text: text('Text'), href: text('Address') }, 'Link');

const stat = () => object({ value: text('Figure'), label: text('Label') }, 'Figure');
const titleBody = (label) => object({ title: text('Title'), body: text('Text') }, label);

/* Every section carries these; each kind adds its own. */
const base = () => ({
  id: text('Anchor (#id)'),
  eyebrow: text('Eyebrow'),
  heading: text('Heading'),
  lead: text('Lead'),
});

/* A section whose items come from a collection: only its own copy is edited here. */
const copyOnly = (label, extra = {}) => ({ label, fields: extra });

const KINDS = {
  hero: { label: 'Hero', fields: { stats: array(stat(), 'Figures'), buttons: array(button(), 'Buttons') } },
  clientLogos: {
    label: 'Client logos',
    fields: {
      button: button(),
      items: array(object({ name: text('Name'), src: text('Logo file'), w: number('Width') }, 'Logo'), 'Logos'),
    },
  },
  ratings: copyOnly('Platform ratings'),
  services: {
    label: 'Services',
    fields: {
      button: button(),
      tabs: array(
        object(
          {
            id: text('Anchor'),
            icon: text('Icon'),
            tab: text('Tab label'),
            title: text('Title'),
            body: text('Text'),
            metric: text('Figure'),
            metricLabel: text('Figure label'),
            links: array(text('Link'), 'Links'),
          },
          'Service',
        ),
        'Services',
      ),
    },
  },
  keyStats: { label: 'Key stats', fields: { items: array(stat(), 'Figures') } },
  cta: { label: 'Call to action', fields: { button: button() } },
  partners: {
    label: 'Partners',
    fields: { items: array(object({ name: text('Name'), src: text('Badge file') }, 'Partner'), 'Partners') },
  },
  work: copyOnly('Case studies', { button: button(), cardLink: object({ text: text('Text'), href: text('Address') }, 'Project link') }),
  testimonials: {
    label: 'Client reviews',
    fields: {
      summaryLabel: text('Summary label'),
      viewAll: object({ text: text('Text'), href: text('Address') }, 'View all link'),
      score: text('Score'),
      scoreLabels: array(text('Label'), 'Score labels'),
      items: array(
        object(
          {
            sector: text('Sector'),
            project: text('Project'),
            summary: text('Project summary'),
            quote: text('Quote'),
            body: text('Review'),
            name: text('Name'),
            role: text('Role'),
            place: text('Place'),
          },
          'Review',
        ),
        'Reviews',
      ),
    },
  },
  solutions: copyOnly('Solutions'),
  accordion: {
    label: 'Accordion',
    fields: {
      band: checkbox('Grey band'),
      columns: number('Columns'),
      items: array(titleBody('Item'), 'Items'),
    },
  },
  whyUs: copyOnly('Why us'),
  awards: copyOnly('Awards', { button: button() }),
  process: {
    label: 'Process',
    fields: {
      invert: checkbox('Grey band', true),
      items: array(object({ step: text('Number'), title: text('Title'), body: text('Text') }, 'Step'), 'Steps'),
    },
  },
  industries: copyOnly('Industries'),
  techStack: copyOnly('Technology stack'),
  faq: copyOnly('FAQ'),
};

const sections = array(
  conditional(
    select('Kind', Object.entries(KINDS).map(([value, k]) => ({ label: k.label, value })), 'cta'),
    Object.fromEntries(Object.entries(KINDS).map(([name, k]) => [name, object({ ...base(), ...k.fields }, k.label)])),
  ),
  'Sections',
);

export default {
  collections: {
    settings: {
      label: 'Site settings',
      path: 'src/content/settings/*',
      format: { data: 'json' },
      schema: {
        name: text('Site name'),
        skipLink: text('Skip link'),
        header: object(
          {
            cta: link(),
            megaNote: text('Menu note'),
            megaLink: link(),
          },
          'Header',
        ),
        stickyCta: object(
          {
            lead: text('Lead'),
            note: text('Note'),
            points: array(text('Point'), 'Points'),
            button: link(),
          },
          'Sticky bar',
        ),
        footer: object(
          {
            form: object(
              {
                heading: text('Heading'),
                lead: text('Lead'),
                namePlaceholder: text('Name placeholder'),
                emailPlaceholder: text('Email placeholder'),
                button: text('Button'),
                policy: text('Privacy line'),
                policyLink: link(),
              },
              'Contact form',
            ),
            officesHeading: text('Offices heading'),
            contact: object(
              {
                questionsLabel: text('Questions label'),
                getInTouch: text('Get in touch'),
                phone: text('Phone'),
                emailLabel: text('Email label'),
                emails: array(text('Email'), 'Emails'),
                followLabel: text('Follow label'),
                socials: array(object({ name: text('Name'), href: text('Address'), src: text('Icon'), w: number('Width'), h: number('Height') }, 'Social'), 'Socials'),
              },
              'Contact strip',
            ),
            copyright: text('Copyright'),
            dmca: object({ src: text('Picture'), alt: text('Alt text') }, 'DMCA badge'),
            legal: array(object({ label: text('Label'), href: text('Address') }, 'Link'), 'Legal links'),
          },
          'Footer',
        ),
      },
    },
    pages: {
      label: 'Pages',
      path: 'src/content/pages/*',
      format: { data: 'json' },
      schema: {
        uri: ignored(),
        title: text('Title'),
        seo: object({ title: text('Search title'), description: text('Search description') }, 'Search engines'),
        sections,
      },
    },
  },
};

/* How the reader should treat a text field (the schema's `options` in markstage.config.mjs). */
/** Text kept as a little HTML: the fields the components draw with set:html and bind as rich text. */
const RICH = /\.(lead|body|heading|quote)$/;
const MULTILINE = /\.(description|summary)$/;
const URL_FIELDS = /\.(href|src|icon)$/;

export const options = {
  rich: (_f, path) => RICH.test(path),
  multiline: (_f, path) => MULTILINE.test(path),
  url: (_f, path) => URL_FIELDS.test(path),
};
