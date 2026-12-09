/* Reads the JSON that Markstage edits. One file per entry, sorted by `order`. */

type Entry = Record<string, any>;

function load(globbed: Record<string, Entry>): Entry[] {
  return Object.entries(globbed)
    .map(([path, mod]) => ({
      id: path.split('/').pop()!.replace(/\.json$/, ''),
      ...((mod as any).default ?? mod),
    }))
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export const faqs = load(
  import.meta.glob('../content/faq/*.json', { eager: true }) as Record<string, Entry>
);

export const services = load(
  import.meta.glob('../content/services/*.json', { eager: true }) as Record<string, Entry>
) as {
  id: string;
  name: string;
  count: string;
  blurb: string;
  icon: string;
  href: string;
  items: { label: string; href: string }[];
}[];

export const caseStudies = load(
  import.meta.glob('../content/casestudies/*.json', { eager: true }) as Record<string, Entry>
);

export const industries = load(
  import.meta.glob('../content/industries/*.json', { eager: true }) as Record<string, Entry>
);

export const techStack = load(
  import.meta.glob('../content/techstack/*.json', { eager: true }) as Record<string, Entry>
);

export const solutions = load(
  import.meta.glob('../content/solutions/*.json', { eager: true }) as Record<string, Entry>
);

export const whyUs = load(
  import.meta.glob('../content/whyus/*.json', { eager: true }) as Record<string, Entry>
);

export const ratings = load(
  import.meta.glob('../content/ratings/*.json', { eager: true }) as Record<string, Entry>
);

export const offices = load(
  import.meta.glob('../content/offices/*.json', { eager: true }) as Record<string, Entry>
);

export const awards = load(
  import.meta.glob('../content/awards/*.json', { eager: true }) as Record<string, Entry>
);

const navEntries = import.meta.glob('../content/navigation/main.json', {
  eager: true,
}) as Record<string, Entry>;

const navRaw = Object.values(navEntries)[0] as any;
export const navigation = (navRaw?.default ?? navRaw ?? {}) as {
  primary: { label: string; href: string }[];
  footer: Record<string, { label: string; href: string }[]>;
};

/* The page entries Markstage edits: one JSON file per page, each a `sections` list. */
const pageEntries = import.meta.glob('../content/pages/*.json', { eager: true }) as Record<string, Entry>;

export const pages = Object.values(pageEntries).map((m: any) => (m.default ?? m)) as import('./schema/sections').Page[];

export function pageAt(uri: string) {
  const page = pages.find((p) => p.uri === uri);
  if (!page) throw new Error(`No page entry has the address "${uri}" — add one in src/content/pages/`);
  return page;
}

/* The site-wide words the header, footer and sticky bar draw: one entry the editor opens on a
   real page (Markstage's `settings`), so they are typed where they stand. */
const settingsEntries = import.meta.glob('../content/settings/site.json', { eager: true }) as Record<string, Entry>;
const settingsRaw = Object.values(settingsEntries)[0] as any;
export const settings = (settingsRaw?.default ?? settingsRaw ?? {}) as Record<string, any>;
