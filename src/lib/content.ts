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

export const caseStudies = load(
  import.meta.glob('../content/casestudies/*.json', { eager: true }) as Record<string, Entry>
);

const navEntries = import.meta.glob('../content/navigation/main.json', {
  eager: true,
}) as Record<string, Entry>;

const navRaw = Object.values(navEntries)[0] as any;
export const navigation = (navRaw?.default ?? navRaw ?? {}) as {
  primary: { label: string; href: string }[];
  footer: Record<string, { label: string; href: string }[]>;
};
