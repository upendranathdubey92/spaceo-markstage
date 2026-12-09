// The attributes that tell the Markstage editor which field of the page an element shows, so a
// writer edits it on the real page. They appear only when MARKSTAGE_EDITOR=1 is set for the build
// or the dev server; every other build is byte for byte what it was without them.
//
// A section is stored in the page's `sections` list as { discriminant, value }, so section 3's
// heading is the field "sections.3.value.heading". Sections.astro makes one binder per section
// and hands it down as the `b` prop; a binding is spread only onto an element that already has a
// class attribute, because Astro gives any other spread element its own scoping class.
import { binder, bind, bindSection, fieldPath, editing, sectionBinder, KINDS } from '@markstage/astro/bind';
import type { Binder, Binding, BindKind } from '@markstage/astro/bind';

export { bind, binder, bindSection, fieldPath, editing, sectionBinder, KINDS };
export type { Binder, Binding, BindKind };
