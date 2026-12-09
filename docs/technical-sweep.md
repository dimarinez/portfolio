# Technical sweep — December 2026

This companion audit covers the homepage, all nine project routes, the shared navigation/contact shell, the proof interaction, image inspection, and error routes. Browser observations and screenshots belong in the main sweep handoff; the checks below are source and HTTP checks, not a substitute for a browser or assistive-technology audit.

## Changes from this review

- Added `ImageInspector.tsx` and its CSS module. Project artifacts can be inspected in a native modal dialog without leaving the case study. The original image is requested only after opening. The dialog has Fit, Detail, and 1:1 modes, native scrolling, keyboard access, Escape and backdrop closing, focus restoration, and loading/error feedback. Detail provides a useful intermediate crop on phones: image width is the smaller of its natural width and the larger of 1200px or twice the viewport width. Both zoomed modes start at the image center and adapt to viewport resizing. Fit remains the default; 1:1 preserves access to original pixels. The trigger has a two-color focus ring for both paper and dark project frames. All four toolbar controls fit a 320px phone and remain at least 44px tall. There is no motion essential to understanding the artifact.
- Expanded `scripts/check-site.mjs` from basic route availability to content, image, metadata, structural HTML, link, and asset validation. It derives the route list from the project content, so new projects are included automatically.
- Reported the coupling between case-study presence and gallery columns, oversized `sizes` hints on paired galleries, and Escape handling limited to the navigation element. The root implementation now handles gallery choices explicitly in `project-presentation.ts`, passes accurate image sizes, and handles Escape at the header level.
- The expanded HTTP check caught a square intrinsic size on the 36×32 homepage mark; its declared dimensions are now 108×96. It also exposed an empty server-rendered body for an unknown project URL, even though the root 404 was branded. Setting `dynamicParams = false` for the statically generated project routes now sends unknown slugs directly to the branded, server-rendered 404.

## Repeatable checks

Run `node scripts/check-site.mjs --assets-only` without a server. This checks:

- Unique project slugs, complete narratives, and specific captions for project images.
- All 46 original/optimized image pairs: image metadata is readable, WebP dimensions match the manifest, and aspect ratios remain intact.
- Presentation coverage for every project, curated artifact existence/captions, valid gallery layouts, and one complete next-project journey through all nine projects.
- The shared social image and all nine project sharing PNGs at 1200×630, readable identity assets, and a real PDF résumé.

With a production server running, `npm run check:site` additionally checks:

- Homepage and all nine case-study routes return 200.
- Unique titles/descriptions, correct canonical and sharing URLs, project-specific Open Graph/Twitter images, large Twitter cards, and indexable public pages.
- One main landmark and h1 per page, document language, skip/contact/résumé links, unique DOM IDs, image alt attributes, image dimensions or responsive fill sizing, and actual image aspect ratios.
- Internal destinations and fragment targets, nonempty linked files, safe external-tab link attributes, served identity/font assets, and PDF response bytes.
- A sitemap containing exactly the current public routes, its robots reference, and two branded, noindex 404 routes with a route home.

Use `PORTFOLIO_URL=http://localhost:3001 npm run check:site` for a different preview port. A timeout is a failure rather than an indefinite hang.

## Verification recorded by the technical reviewer

- `npm run typecheck` passed after adding the inspector, its focus treatment, and the final three-stage image scaling refinement.
- ESLint passed for `ImageInspector.tsx`, including the Detail mode refinement. Final browser inspection of the new Detail mode remains with the root reviewer.
- The final assets-only run passed all nine narratives, captions, 46 original/rendition pairs, curated presentation assets, the complete next-project cycle, identity assets, all ten sharing images, and résumé.
- The final `npm run check:site` passed against the rebuilt production server on port 3000: all ten public pages, metadata, landmarks, IDs, links/anchors, image dimensions, served assets/fonts/PDF, sitemap/robots, and both branded, server-rendered 404 routes.

## Boundaries

This review does not certify WCAG conformance, assistive-technology behavior across every browser, real-user performance, external destination availability, or any awards outcome. Browser-based checks should cover the inspector's fit/actual-size states, touch scrolling, keyboard focus and Escape, the menu, reduced motion, direct project navigation, browser back, contact, and résumé access. No production deployment was performed.

The local Next production server can print `Internal: NoFallbackError` for unknown project URLs. Inspection of the installed framework confirms this is its deliberate routing signal for a missing statically generated slug: the app-page handler throws it, the router catches it and continues to the branded 404, and a separate cache `waitUntil` promise logs the handled rejection through its generic error callback. Both HTTP status and visible server-rendered 404 content pass validation. No application workaround or dependency change was added for this diagnostic.
