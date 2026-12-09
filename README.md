# Dillon Marinez — The work. And the workings.

A rebuilt Next.js portfolio centered on **Working proof**: the finished interface and the system behind it. The opening Inkfire study lets visitors change a jersey’s name and number, reveal its placement guides, and download an editable SVG. It is clearly labeled as an illustrative reconstruction. Eight case studies lead with native diagrams or working illustrations; Groove Motive keeps one real listening-room capture. Original project screens are available on demand as supporting material.

Four featured stories lead the portfolio: Inkfire, PGA TOUR Superstore, Groove Motive Records, and ASICS. Five additional projects are available in the archive. All nine have their own developed narrative, curated artifacts, shareable URL, and project-specific sharing image. The custom identity uses an open seam, registration corners, and original geometric lettering across the site and brand assets.

The three concepts, selection rationale, and reference study are recorded in [creative directions](docs/creative-directions.md). Claims and attribution are documented in the internal [source audit](docs/source-audit.md).

## Run locally

From the repository root:

```bash
npm install
npm run dev
```

Open the local URL printed by Next.js, normally [localhost:3000](http://localhost:3000).

For a production preview, stop the development server first so it does not share `.next` build output with the production process:

```bash
npm run build
npm run start
```

Production deployment uses the existing GitHub/Vercel connection on `main`.

Page navigation uses progressive native view transitions: selected project artwork and titles move between the overview and case study, with a brief registration-corner reveal. Motion lasts at most 460 ms and is disabled for reduced motion. Real document links preserve browser history, native hash navigation, and operation without JavaScript. Browsers without cross-document view transitions navigate normally. See [transition notes](docs/page-transitions.md) for implementation and verification details.

## Update the portfolio

| File                                                                 | What to edit                                                                                                  |
| -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| `src/app/data.ts`                                                    | Project facts, roles, credits, dates, original image paths, external links, and employment history.           |
| `src/app/case-studies.ts`                                            | Developed first-person narratives and image captions, keyed by project ID.                                    |
| `src/app/project-presentation.ts`                                    | Supporting source-screen sequence, Groove hero, outcome heading, and next-project handoff.                    |
| `src/app/image-manifest.ts`                                          | Optimized image paths and actual dimensions, keyed by original image URL.                                     |
| `src/app/page.tsx`                                                   | Curated homepage selection, opening copy, About, and project treatments.                                      |
| `src/app/work/[slug]/page.tsx`                                       | Shared case-study layout and project-specific interactive sections.                                           |
| `src/app/components/ImageInspector.tsx`, `ImageInspector.module.css` | Accessible in-page image inspection, fit/actual-size behavior, loading/error states, and responsive controls. |
| `src/app/globals.css`                                                | Shared color, typography, spacing, motion tokens, layouts, and responsive rules.                              |
| `src/app/components/WorkingProof.tsx`                                | Interactive garment study, input behavior, view states, and SVG export.                                       |
| `src/app/components/BookingStudy.tsx`, `FormStudy.tsx`               | Illustrative booking journey and shared-form example.                                                         |
| `src/app/components/WorkMap.tsx`, `ProjectGlyph.tsx`                 | Native project diagrams and homepage previews, with paired CSS modules.                                       |
| `src/app/components/SourceArchive.tsx`                               | Supporting screens, mounted only when opened.                                                                 |
| `src/app/components/WorkingProof.module.css`                         | The study’s visual treatment and responsive/reduced-motion behavior.                                          |
| `src/app/components/SiteHeader.tsx`, `SiteFooter.tsx`                | Navigation and contact links.                                                                                 |
| `src/app/layout.tsx`                                                 | Global titles, social metadata, canonical domain, and identity metadata.                                      |

To add a project, add its facts to `data.ts`; its `/work/<id>` route and sitemap entry are generated automatically. Add a narrative to `case-studies.ts`, choose an explanatory artifact in the project route, and add a supporting-screen sequence/next project to `project-presentation.ts`. Register approved originals in `image-manifest.ts`, then run `node scripts/prepare-case-images.cjs` to create lossless, full-resolution WebP masters. See [visual storytelling](docs/visual-storytelling.md) for the exact editing workflow and research. Generate project sharing assets with `node scripts/generate-project-social.cjs`. Add a deliberate homepage treatment when promoting a project to featured work.

The existing résumé path remains `/Dillon_Marinez_Resume_2026.pdf`. Update that file to retain existing links, or change the header, footer, and About links together. Contact remains `dillonmarinez@gmail.com`.

## Editable brand assets

[The brand guide](public/brand/README.md) describes the construction and asset variants. `public/brand/` contains:

- Original path-based SVG wordmark and compact mark, including black and white versions.
- SVG favicon and raster sizes from 16 to 512 pixels.
- Editable `social.svg` and the production-ready 1200 × 630 `social.png`.

Regenerate the core assets with `node scripts/generate-brand.cjs`, and project cards with `node scripts/generate-project-social.cjs`. The `public/brand/projects/` directory includes nine self-contained editable SVG masters and their 1200 × 630 PNG exports. The mark was inspected at 16 and 32 pixels, and the wordmark at mobile header size; the comparison is in [brand inspection](docs/previews/brand-inspection.png).

The existing PP Neue Montreal font files are served locally. Legacy canvas and animation components remain in the repository to preserve earlier work; the rebuilt homepage and layout do not import them.

## Validation completed

These checks passed on the implemented site:

```bash
npm run lint
npm run typecheck
npm run build
```

The production build generated 16 static entries, including all nine project routes. The homepage’s reported first-load JavaScript was approximately 115 kB.

With the production server running, the following also passed:

```bash
npm run check:site
```

That check covers all nine narratives and image sequences, 51 original/WebP pairs, sharing assets, the homepage and nine project routes, metadata, internal links/anchors, structural HTML, image dimensions, fonts, PDF bytes, sitemap/robots, and two branded 404 routes. Set `PORTFOLIO_URL` if the server uses another address. Run `node scripts/check-site.mjs --assets-only` for file checks without a server.

The follow-up quality sweep reviewed the homepage, all nine case studies, and branded 404 at desktop and phone widths. See [the sweep handoff](docs/quality-sweep.md) for the exact checks, changes, and previews. The initial review covered the homepage and Inkfire at **1440 × 1000** and **390 × 844**, including a second composition pass and a 320-pixel overflow spot check. The journey through work, case study, and contact was exercised along with a direct case-study link, browser back, mobile navigation, keyboard controls, and touch-sized controls. The personalization study was edited, switched between views, and used to download a real SVG, which was rendered with Sharp for inspection. Reduced motion was checked with the media preference active and computed transition durations at `0s`.

The résumé link opened the correct two-page PDF in a new tab. The installed Adobe viewer showed an optional sign-in prompt; after dismissing it, both pages were confirmed in the viewer. HTTP status and the actual PDF header were also checked. This was a focused browser and source review, not a Lighthouse run or a comprehensive automated accessibility audit. Existing dependency audit findings were not remediated as part of this rebuild.

The current image pipeline preserves all 51 registered originals at their native resolution in lossless WebP masters. Next.js produces responsive images at quality 95 when requested. Eight case studies load no project screenshot in their initial presentation; the optional source archive mounts its images only when opened. This supersedes the earlier 2000-pixel, twice-compressed delivery strategy. Original files remain inspectable in Fit, Detail, and 1:1 views.

The latest [visual-storytelling handoff](docs/visual-storytelling.md) records the research, eight native case-study leads, one deliberate image exception, and final verification.

## Previews

|                    | Desktop                                                   | Phone                                                       |
| ------------------ | --------------------------------------------------------- | ----------------------------------------------------------- |
| Homepage           | [Preview](docs/previews/storytelling/home-desktop.jpg)    | [Preview](docs/previews/storytelling/home-mobile.jpg)       |
| Inkfire case study | [Preview](docs/previews/storytelling/inkfire-desktop.jpg) | [Preview](docs/previews/storytelling/inkfire-mobile.jpg)    |
| PGA booking study  | [Preview](docs/previews/storytelling/pga-desktop.jpg)     | [Preview](docs/previews/storytelling/pga-review-mobile.jpg) |
| ASICS form study   | [Preview](docs/previews/storytelling/asics-desktop.jpg)   | [Preview](docs/previews/storytelling/asics-mobile.jpg)      |

## Material that would strengthen future updates

- A specific constraint and rejected alternative for Inkfire, PGA, or ASICS, identifying the decision you personally owned.
- Exact project delivery dates where the current evidence only establishes employment periods.
- Approved outcome measurements with their context, if you want quantified results.
- An approved before/after component artifact if you want to tell a legacy-to-design-system migration story; the current sources establish reusable patterns but not that migration.
- Approved payment-flow or test artifacts for a more detailed Disney/Apple Pay case study.

These gaps remain in the handoff rather than becoming public claims. Existing client/team credits and Inkfire’s local-test-data disclosure are preserved.
