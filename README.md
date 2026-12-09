# Dillon Marinez — The work. And the workings.

A rebuilt Next.js portfolio centered on **Working proof**: the finished interface and the system behind it. The opening Inkfire study lets visitors change a jersey’s name and number, reveal its placement guides, and download an editable SVG. It is clearly labeled as an illustrative reconstruction; the case studies show the actual supplied product screenshots.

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

No production deployment was performed. Existing deployment configuration remains yours to use.

## Update the portfolio

| File | What to edit |
| --- | --- |
| `src/app/data.ts` | Project facts, roles, credits, dates, original image paths, external links, and employment history. |
| `src/app/case-studies.ts` | Developed first-person narratives and image captions, keyed by project ID. |
| `src/app/project-presentation.ts` | Lead artifact, deliberate gallery sequence/columns, outcome heading, and next-project handoff. |
| `src/app/image-manifest.ts` | Optimized image paths and actual dimensions, keyed by original image URL. |
| `src/app/page.tsx` | Curated homepage selection, opening copy, About, and project treatments. |
| `src/app/work/[slug]/page.tsx` | Shared case-study layout and project-specific interactive sections. |
| `src/app/components/ImageInspector.tsx`, `ImageInspector.module.css` | Accessible in-page image inspection, fit/actual-size behavior, loading/error states, and responsive controls. |
| `src/app/globals.css` | Shared color, typography, spacing, motion tokens, layouts, and responsive rules. |
| `src/app/components/WorkingProof.tsx` | Interactive garment study, input behavior, view states, and SVG export. |
| `src/app/components/WorkingProof.module.css` | The study’s visual treatment and responsive/reduced-motion behavior. |
| `src/app/components/SiteHeader.tsx`, `SiteFooter.tsx` | Navigation and contact links. |
| `src/app/layout.tsx` | Global titles, social metadata, canonical domain, and identity metadata. |

To add a project, add its facts to `data.ts`; its `/work/<id>` route and sitemap entry are generated automatically. Add a narrative to `case-studies.ts` and a deliberate image sequence/next project to `project-presentation.ts`. Put original images in `public/projects/`, create appropriately sized WebP renditions in `public/images/cases/`, and register their source URLs and dimensions in `image-manifest.ts`. The case layout falls back to the original when there is no rendition. Generate project sharing assets with `node scripts/generate-project-social.cjs`. Add a deliberate homepage treatment when promoting a project to featured work.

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

That check covers all nine narratives and image sequences, 46 original/WebP pairs, sharing assets, the homepage and nine project routes, metadata, internal links/anchors, structural HTML, image dimensions, fonts, PDF bytes, sitemap/robots, and two branded 404 routes. Set `PORTFOLIO_URL` if the server uses another address. Run `node scripts/check-site.mjs --assets-only` for file checks without a server.

The follow-up quality sweep reviewed the homepage, all nine case studies, and branded 404 at desktop and phone widths. See [the sweep handoff](docs/quality-sweep.md) for the exact checks, changes, and previews. The initial review covered the homepage and Inkfire at **1440 × 1000** and **390 × 844**, including a second composition pass and a 320-pixel overflow spot check. The journey through work, case study, and contact was exercised along with a direct case-study link, browser back, mobile navigation, keyboard controls, and touch-sized controls. The personalization study was edited, switched between views, and used to download a real SVG, which was rendered with Sharp for inspection. Reduced motion was checked with the media preference active and computed transition durations at `0s`.

The résumé link opened the correct two-page PDF in a new tab. The installed Adobe viewer showed an optional sign-in prompt; after dismissing it, both pages were confirmed in the viewer. HTTP status and the actual PDF header were also checked. This was a focused browser and source review, not a Lighthouse run or a comprehensive automated accessibility audit. Existing dependency audit findings were not remediated as part of this rebuild.

All 46 unique case-gallery images received WebP renditions at a maximum width of 2000 pixels and quality 87. Combined size fell from **27.35 MB to 3.93 MB (85.6% smaller)**. Originals load on demand inside an accessible image viewer, with Fit, Detail, and 1:1 views. Paired galleries request appropriately sized responsive images.

## Previews

| | Desktop | Phone |
| --- | --- | --- |
| Homepage | [Preview](docs/previews/sweep/home-desktop.jpg) | [Preview](docs/previews/sweep/home-mobile.jpg) |
| Inkfire case study | [Preview](docs/previews/sweep/inkfire-desktop.jpg) | [Preview](docs/previews/sweep/inkfire-mobile.jpg) |

## Material that would strengthen future updates

- A specific constraint and rejected alternative for Inkfire, PGA, or ASICS, identifying the decision you personally owned.
- Exact project delivery dates where the current evidence only establishes employment periods.
- Approved outcome measurements with their context, if you want quantified results.
- An approved before/after component artifact if you want to tell a legacy-to-design-system migration story; the current sources establish reusable patterns but not that migration.
- Approved payment-flow or test artifacts for a more detailed Disney/Apple Pay case study.

These gaps remain in the handoff rather than becoming public claims. Existing client/team credits and Inkfire’s local-test-data disclosure are preserved.
