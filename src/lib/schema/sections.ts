// What a page's `sections` list may hold. Kept in step with markstage/page-fields.mjs, which tells
// the editor the same thing; test/sections.test.mjs compares the two kind by kind.

export interface Button {
  text: string;
  href: string;
  variant?: 'primary' | 'ghost';
  arrow?: boolean;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Item {
  title: string;
  body?: string;
  icon?: string;
}

/** Every section carries these; each kind adds its own. */
interface Base {
  id?: string;
  eyebrow?: string;
  heading?: string;
  lead?: string;
}

export interface HeroSection extends Base {
  stats: Stat[];
  buttons: Button[];
}

export interface LogosSection extends Base {
  button?: Button;
  items: { name: string; src: string; w: number }[];
}

export interface ServiceTab extends Base {
  id: string;
  icon: string;
  tab: string;
  title: string;
  body: string;
  metric: string;
  metricLabel: string;
  links: string[];
}

export interface ServicesSection extends Base {
  tabs: ServiceTab[];
}

export interface StatsSection extends Base {
  items: Stat[];
}

export interface CtaSection extends Base {
  button: Button;
}

export interface PartnersSection extends Base {
  items: { name: string; src: string }[];
}

export interface WorkSection extends Base {
  button?: Button;
  cardLink: { text: string; href: string };
}

export interface Review {
  sector: string;
  project: string;
  summary: string;
  quote: string;
  body: string;
  name: string;
  role: string;
  place: string;
  scores?: { label: string; value: string }[];
}

export interface TestimonialsSection extends Base {
  items: Review[];
  summaryLabel: string;
  viewAll: { text: string; href: string };
  score: string;
  scoreLabels: string[];
}

export interface AccordionSection extends Base {
  band?: boolean;
  columns?: 2 | 3;
  items: { title: string; body: string }[];
}

export interface ProcessSection extends Base {
  invert?: boolean;
  items: { step?: string; title: string; body: string }[];
}

/** A section with nothing but its own copy; its items come from a collection. */
export type CopySection = Base & { button?: Button };

export type SectionValue =
  | HeroSection
  | LogosSection
  | ServicesSection
  | StatsSection
  | CtaSection
  | PartnersSection
  | WorkSection
  | TestimonialsSection
  | AccordionSection
  | ProcessSection
  | CopySection;

export const KINDS = [
  'hero',
  'clientLogos',
  'ratings',
  'services',
  'keyStats',
  'cta',
  'partners',
  'work',
  'testimonials',
  'solutions',
  'accordion',
  'whyUs',
  'awards',
  'process',
  'industries',
  'techStack',
  'faq',
] as const;

export type SectionKind = (typeof KINDS)[number];

export interface Section {
  discriminant: SectionKind;
  value: SectionValue;
}

export interface Page {
  uri: string;
  title: string;
  seo?: { title?: string; description?: string };
  sections: Section[];
}
