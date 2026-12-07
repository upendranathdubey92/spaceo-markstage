# spaceo-markstage

A rebuild of the Space-O Technologies homepage in **Astro 7** with **Tailwind CSS 4**, using
[Markstage](https://github.com/spcaeo/markstage) as a Git-based CMS.

## What is here

Two design variants of the same homepage, sharing one component library, one logo-derived palette
and one theme system:

- `/` — stacked layout: delivery board hero, tabbed services, card grids
- `/v2/` — editorial layout: topographic contour hero, dense capability index, data charts,
  horizontal work scroller

### Design system

Every colour comes from the two in the official logo — `#A3C423` green and `#1A1818` dark.
`#5F7510` is the green darkened until it passes contrast as text on a light ground (5.2:1); the
raw green is only ever a fill. A palette audit in the test suite asserts that no third hue reaches
the page in either theme.

- Light theme by default, with a light/dark toggle that persists and does not flash on load
- Theme flipping uses Tailwind 4's `@theme inline` so the tokens stay as `var()` at runtime
- Alternating inverted section bands that re-invert correctly when the page theme changes
- 31 hand-authored interface icons, drawn on scroll via `stroke-dashoffset`
- Word-by-word headline reveal, count-ups and meters — all opt-in from JS, so nothing is hidden
  without it, and everything collapses under `prefers-reduced-motion`

## Requirements

- **Node.js 22.23.4+** (Astro 7). Node 24 LTS recommended.
- A clone of [markstage](https://github.com/spcaeo/markstage) **beside this folder**, because the
  `@markstage/*` packages are not on npm until 0.6.0 and are linked by relative path:

```
parent/
├─ Astro/          ← this repo
└─ markstage/      ← git clone https://github.com/spcaeo/markstage.git
```

Run `npm install` **inside the markstage clone too** — npm symlinks `file:` dependencies but does
not install their own dependencies.

## Run

```sh
npm install
npx astro dev        # site + editor at /markstage/
npx astro build      # static output; the editor is not included
npx astro preview
```

The editor only exists in `astro dev`. The production build contains no reference to it.

## Content

Editable through Markstage, as JSON under `src/content/`:

| Collection | Entries | Renders |
| --- | --- | --- |
| `faq` | 6 | FAQ section |
| `casestudies` | 4 | Work section, both variants |
| `navigation` | 1 | Header and footer menus |

The rest of the page content is still hardcoded in components and is not yet editable.

## Status

Work in progress. Not deployed, and not connected to the live spaceotechnologies.com site.
Several routes linked from the page (`/contact/`, `/our-work/`, `/privacy-policy/`) do not exist
yet, and some body copy is placeholder pending review.
