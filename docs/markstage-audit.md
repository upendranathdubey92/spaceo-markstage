# Markstage audit — what we hand-built that 0.7.1 already does

Run after upgrading 0.5.0 → 0.7.1 (commit `67996e6`), against `markstage/docs/CONFIG.md`,
`HEAD-KIT.md`, `SETTINGS-PAGE.md` and the installed package's own exports.

This is wp-to-markstage's **lesson 1** applied to this repo: *"We hand-built what Markstage
already had."* Nothing below is wasted work — the SEO checker confirms the output is correct —
but each row is code we now maintain that a config key would maintain for us.

## A. Config: 4 of 19 keys in use

```
USED      siteName   collections   themes   forms
NOT USED  siteUrl    compat        media    authors     frames
          pageTypes  topics        locales  settings    editButton
          head       locks         redirects            health      integrations
```

## B. Our code vs the feature that replaces it

| Our code | Lines | The feature | Priority |
|---|---:|---|---|
| `Base.astro` head block: title, description, canonical, og:*, twitter:*, og:image:width/height/type/alt | ~30 | `<Head>` from `@markstage/astro/seo` writes all of it, and reads the image's real size off disk | **High** |
| the 11 JSON-LD nodes added in `97c02d0` (Organization, WebPage, BreadcrumbList, 7×Service, FAQPage) | ~60 | the head kit's graph + a collection's `schema` mapping. Services and offers have their own section in HEAD-KIT.md | **High** |
| `src/pages/sitemap.xml.ts` | ~40 | "Sitemap and robots.txt in the head kit", switched on in Site settings | **High** |
| `public/og/home.png` + its meta tags | — | `social` settings (site-wide default share card). **The PNG stays** — it becomes `social.image` | Medium |
| the redirect map assembled from the live sitemap | — | `redirects: true` + `markstage-server redirects import --from rankmath` | **High** |

The head kit runs at the end of `astro build` over the output folder, so it needs **no Markstage
server**. It adds nothing in `astro dev` or the preview.

## C. Why the editor shows nothing to edit

Three separate causes, all ours:

1. **No `pages` collection.** `src/pages/index.astro` is Astro code. Markstage can only open what
   a collection lists, so there is nothing to click. Entries that *are* registered open fully —
   `#/p/faq/nda` gives Visual / Source / Outline and "Click any text on the page to edit it."
2. **No `bind()` anywhere.** `@markstage/astro/bind` ships `bind`, `binder`, `bindSection` and
   `sectionBinder`, which put `data-ms-field` and `data-ms-kind` on an element. Without them the
   canvas has nothing to target. We call it zero times.
3. **Most words are not in a file.** Of the 22 home-page components:

   | | Count | Which |
   |---|---:|---|
   | editable in Markstage today | **4** | Header, Footer, CaseStudies, Faq |
   | in a content file, not registered | **6** | Ratings, Solutions, WhyUs, Awards, Industries, TechStack |
   | hardcoded in `.astro`, no file | **12** | Hero, Services, KeyStats, ClientLogos, Partners, Testimonials, PipelineDiagram, HireDevelopers, CardGrid, CtaBanner, ChapterNav, StickyCta |

   `services` is the sharp one: the collection exists **and** `Services.astro` carries its own
   array of seven. The page does not read the collection.

## D. The order to fix it

1. **Register the 6 existing collections** — one entry each in `markstage.config.mjs`. Cheapest
   win; makes 6 more sections editable immediately.
2. **Turn on `head`** and delete the hand-written head, JSON-LD and `sitemap.xml.ts`. Verify with
   `growth tech_seo_check` that the output is unchanged or better (it is currently 97 OK / 15 WARN
   / 1 FAIL, which is the bar to beat).
3. **Make the home page a collection entry** with a `sections` array, drawn by the components we
   already have, with `bindSection`/`binder` on each field. This is wp-to-markstage step 05 and it
   is the pattern every other page then repeats.
4. **Move the 12 hardcoded components' data into that entry's sections.**
5. **Turn on `redirects`** and import the Rank Math redirects.

Steps 1 and 2 do not touch the design. Step 3 is where the "pixel to pixel" requirement has to be
held: the components stay exactly as they are, only their data moves.

---

## Update, 2026-12-09 — the homepage is now a Markstage page entry

The gap this audit opened at the top ("`bind()` is called zero times, the editor has no page to
edit") is closed for the homepage.

**What changed**

- `src/content/pages/home.json` — the page: `uri`, `title`, `seo`, and a **21-entry `sections`
  list**, each `{ discriminant, value }`. Every word that used to be typed into a `.astro` file
  is in here.
- `markstage.config.mjs` — a **`pages` collection** (`url: '{uri}'`), and a **`schema`** key
  pointing at `markstage/page-fields.mjs`, the field schema that tells the editor what each kind
  of section holds. The editor's "Add section" now offers **17 kinds**.
- `src/components/sections/Sections.astro` — draws the list, one component per `discriminant`.
- `src/components/sections/plan.ts` — one `sectionBinder(i)` and one `bindSection(i)` per section.
- `src/components/sections/SplitHead.astro` — live's 740/520 header, bound once instead of eleven
  times.
- `src/lib/markstage/bind.ts` — the re-export the section components import.
- `src/lib/schema/sections.ts` — what the build accepts; `markstage/page-fields.mjs` must agree.
- `src/pages/index.astro` went from **235 lines of copy and imports to 50 lines** that only draw.
- `HireDevelopers.astro` is gone: on live it is just another call-to-action band, so it is now a
  `cta` section like the other three.

**Verified**

- Normal build: **0** `data-ms-` attributes anywhere. The site's output is unchanged.
- `MARKSTAGE_EDITOR=1` build: **21 `data-ms-section`** marks and **143 `data-ms-field`** bindings.
- Round trip against the pre-refactor build: **1422 elements before, 1422 after**, and the only
  differences are the three `data-reveal` attributes that moved onto the process section's header
  wrapper when it started using `SplitHead`, plus the two hidden inputs the footer script fills in
  at runtime. Tags, classes, attributes and text are otherwise identical.
- In the editor: Pages → Home opens with the section outline (1. Hero … 21. FAQ), the Visual tab
  renders the real page, and clicking the hero `<h1>` makes it `contenteditable` and focused
  (`class="t-display text-ink ms-hover ms-editing"`).
- 16 pages, 0 failed requests, 0 console errors; headings and eyebrows still identical to live.

**Still hand-built**

The other 15 pages are still `.astro` files with their copy inline. They can follow the same
shape — one JSON entry each, the same section kinds — but none of them is section-built yet.

---

## Verification, 2026-12-09 — every section checked against the real editor

Run with `scratchpad/fullcheck.mjs`, headed Chromium, against `astro dev` on 127.0.0.1:4321.
Artifacts: `~/.claude/playwright-runs/20261209-1430-markstage-fullcheck/`. **52 of 53 passed.**

What each section was put through:

- **A — the editor's screens.** The outline lists 21 rows; each one can be picked and its own
  fields appear in the side panel.
- **B — a real save.** A change is written through the editor's own save route
  (`PUT /markstage/api/collections/pages/entries/home`, the route the editor itself uses — the
  dev API refuses a write whose `Origin` is not its own, so curl cannot stand in for the editor),
  then checked in `home.json` **and** in the page the dev server draws, then put back.
- **C — the header, footer and sticky bar**, the same way, through `settings/site`.
- **D — the files**, compared by SHA-1 before and after the whole run.

| # | Section | Panel fields | Save → file | → page | Revert |
|---|---|---|---|---|---|
| 01 | hero | 17 | ok | ok | ok |
| 02 | clientLogos | 25 | ok | ok | ok |
| 03 | ratings | 3 | ok | ok | ok |
| 04 | services | 133 | ok | ok | ok |
| 05 | keyStats | 11 | ok | ok | ok |
| 06 | cta | 7 | ok | ok | ok |
| 07 | partners | 9 | ok | ok | ok |
| 08 | work | 9 | ok | ok | ok |
| 09 | testimonials | 35 | ok | ok | ok |
| 10 | solutions | 3 | ok | ok | ok |
| 11 | cta | 7 | ok | ok | ok |
| 12 | accordion (AI) | 9 | ok | ok | ok |
| 13 | whyUs | 3 | ok | ok | ok |
| 14 | awards | 7 | ok | ok | ok |
| 15 | accordion (responsible AI) | 9 | ok | ok | ok |
| 16 | process | 16 | ok | ok | ok |
| 17 | accordion (engagement) | 9 | ok | ok | ok |
| 18 | cta (hire) | 7 | ok | ok | ok |
| 19 | industries | 3 | ok | ok | ok |
| 20 | techStack | 3 | ok | ok | ok |
| 21 | faq | 3 | ok | ok | ok |
| — | **Header** | 6 | ok | ok | ok |
| — | **Footer** | 45 | ok | ok | ok |
| — | **Sticky bar** | 6 | ok | ok | ok |

`home.json` and `site.json` are byte for byte what they were (SHA-1 compared), and `git status`
is clean after the run.

The three "copy only" sections (ratings, solutions, whyUs, industries, techStack, faq) show three
fields because their items live in their own collections, which have their own editor screens.

### Frontend, the same day

- Build: 16 pages. **0 `data-ms-` attributes** in a normal build.
- DOM of the built homepage against the pre-sections build: **1422 elements either way.**
- 16 pages: **0 failed requests, 0 console errors**, no horizontal overflow at 390px.
- Headings and eyebrows: **36 of 36 identical to live.**
- The header and footer draw from `settings/site.json` on every page, not just the homepage
  (checked on `/contact-us/`, `/services/ai/`, `/sitemap/`). The sticky bar is homepage-only,
  as it was before.

### The two things that are not green, both dev only

1. `504` on `http://127.0.0.1:4321/@id/astro/runtime/client/dev-toolbar/entrypoint.js`.
   **Astro's own dev toolbar**, not Markstage and not this site's code. It exists only in
   `astro dev`; the built site has no toolbar and no console error. On the editor screens it
   appears on the first load and is gone on the second.
2. `409` on `http://127.0.0.1:4321/markstage/api/preview/settings/site` — the settings entry's
   canvas cannot draw in `astro dev`. The editor's client supports the settings page
   (it draws the parts, and the 14 bindings are in the HTML), but 0.7.1's dev preview route
   resolves an entry's address without the settings fallback, so it answers "This collection has
   no page address". **Every field still edits through the side panel**, and every save reaches
   the page, as the table above shows. Giving the collection `url: '/'` makes the preview work
   but then the editor opens the Home page entry instead of the settings one, so it is left as
   the docs specify.
