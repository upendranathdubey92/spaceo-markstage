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
