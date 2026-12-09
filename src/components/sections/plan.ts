// What Sections.astro works out before it draws: one binder per section, so each component can mark
// its own fields for the Markstage editor, and the outline mark on the band itself.
import { sectionBinder, bindSection, type Binder } from '../../lib/markstage/bind';
import type { Section } from '../../lib/schema/sections';

/** What every section component receives. */
export interface SectionProps<V = any> {
  section: V;
  index: number;
  /** field bindings under sections.<index>.value — empty outside editor mode */
  b: Binder;
}

export function planBindings(sections: Section[]) {
  return {
    binders: sections.map((_, i) => sectionBinder(i)),
    marks: sections.map((_, i) => bindSection(i)),
  };
}
