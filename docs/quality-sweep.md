# Portfolio quality sweep

Completed locally on December 8, 2026. No production deployment was performed.

## What improved

The archive was the weakest part of the initial rebuild: five pages repeated their summaries, and several opened with marketing imagery that did not explain the engineering. All nine projects now have a specific first-person narrative, a deliberate lead artifact, accurate captions, and a meaningful outcome heading. The new `project-presentation.ts` separates image and layout decisions from the presence of editorial content.

- **Inkfire:** retained the personalization workspace as the lead and added the order-management artifact to connect the story through production.
- **PGA:** retained the service/date/confirmation sequence, preserved the dedicated confirmation crop, and corrected the store-selection caption.
- **ASICS:** promoted the complete email form to the lead; kept the responsibility diagram and secondary support interfaces.
- **Groove Motive:** kept the listening room as the lead and curated the catalogue, instructions, events, and video views.
- **UGG, prAna, Disney, Sackcloth:** promoted product/listing interfaces over generic campaign banners. The Disney payment screenshot is described as storefront context, not proof of the Apple Pay integration.
- **There Is A Light:** restored the grant-process artifact to the gallery and corrected the testimonial caption.
- **All projects:** added in-page original-image inspection, appropriately sized responsive images, individual social cards, and a complete next-project route through all nine cases.

The technical pass also fixed Escape from the mobile menu toggle, an incorrect reserved aspect ratio for the About monogram, a skip-link capture artifact, a fallback for browsers without `Intl.Segmenter`, and the server-rendered branded 404 for unknown project slugs. The original résumé path and contact details remain intact.

## Browser review

Reviewed the homepage, all nine case studies, and the branded 404 in Chrome at **1440 × 1000** and **390 × 844**. Captured full-page and opening-frame screenshots, inspected the image sequences and page pacing, and checked every project for unloaded images and horizontal overflow. The nine cases had no unloaded images or document overflow at either primary viewport.

Additional **320 × 900** and **768 × 900** layout checks covered the homepage, all nine projects, and an unknown project URL. All 22 checks had no horizontal document overflow. These were responsive browser viewports, not physical iOS/Android device tests.

Interaction checks included:

- Home → Inkfire → browser back → contact; direct case-study navigation; archive expansion and project links; and the 404 recovery link.
- Mobile menu opening, link selection, and Escape while the toggle had focus.
- Keyboard skip link, visible focus, Tab/Enter operation of the garment/pattern controls, image-dialog Escape, and focus restoration to its original trigger.
- Name/number input limits: fourteen wide letters fit within the garment placement; numeric input remained two digits; no resulting page overflow.
- Image viewer Fit / Detail / 1:1 behavior, deferred originals, centered zoom, full-screen phone composition, and controls at least 44px tall. The added Detail view preserves useful context at phone widths; all four controls fit at 320px. Keyboard ArrowRight panned the image, Fit reset both scroll offsets to zero, and 1:1 preserved the original 3840px width.
- Reduced motion enabled through Chrome DevTools: `matchMedia` reported the reduced preference, the garment transition computed to `0s`, scrolling computed to `auto`, and Pattern still exposed the same story. The preference was reset afterward.
- Résumé link opened the correct PDF in a separate tab. Chrome’s installed Adobe viewer reported the document loaded and exposed both pages. No sign-in was required.

The Chrome profile includes extensions; an Adobe overlay can appear in screenshots. A transient extension-style message-channel error appeared during repeated navigation. It did not coincide with a failed route or interaction, and a direct prAna reload did not reproduce it. This review did not use Lighthouse or claim a performance/accessibility score, and it is not a certification of WCAG or cross-browser conformance.

## Checks run

All passed on the final production build:

```bash
npm run lint
npm run typecheck
npm run build
npm run check:site
node scripts/check-site.mjs --assets-only
```

Prettier checks also passed for the changed implementation files. The build generated 16 static entries, including all nine project pages. Reported first-load JavaScript: approximately **115 kB** for home and **117 kB** for case studies.

The expanded site check validates all nine narratives and image sequences, 46 original/WebP image pairs, image dimensions and captions, ten sharing cards, identity/font assets, PDF bytes, all ten public pages, unique titles/descriptions, canonical/Open Graph/Twitter metadata, landmarks and DOM IDs, local links and fragment targets, the sitemap/robots files, and two visible server-rendered branded 404 routes.

The full-resolution originals are loaded only when requested in the inspector. The existing optimized image set remains 85.6% smaller than the original set. Paired galleries now advertise their actual approximate desktop width rather than requesting full-page renditions.

## Previews

| Page | Desktop | Phone |
| --- | --- | --- |
| Homepage | [Opening](previews/sweep/home-desktop.jpg) | [Opening](previews/sweep/home-mobile.jpg) |
| Inkfire | [Opening](previews/sweep/inkfire-desktop.jpg) | [Opening](previews/sweep/inkfire-mobile.jpg) |
| PGA TOUR Superstore | [Opening](previews/sweep/pga-desktop.jpg) | [Opening](previews/sweep/pga-mobile.jpg) |
| ASICS | [Opening](previews/sweep/asics-desktop.jpg) | [Opening](previews/sweep/asics-mobile.jpg) |
| Groove Motive | [Opening](previews/sweep/groove-motive-desktop.jpg) | [Opening](previews/sweep/groove-motive-mobile.jpg) |
| UGG | [Opening](previews/sweep/ugg-desktop.jpg) | [Opening](previews/sweep/ugg-mobile.jpg) |
| prAna | [Opening](previews/sweep/prana-desktop.jpg) | [Opening](previews/sweep/prana-mobile.jpg) |
| Disney | [Opening](previews/sweep/disney-desktop.jpg) | [Opening](previews/sweep/disney-mobile.jpg) |
| There Is A Light | [Opening](previews/sweep/there-is-a-light-desktop.jpg) | [Opening](previews/sweep/there-is-a-light-mobile.jpg) |
| Sackcloth & Ashes | [Opening](previews/sweep/sackcloth-desktop.jpg) | [Opening](previews/sweep/sackcloth-mobile.jpg) |
| Branded 404 | [Opening](previews/sweep/404-desktop.jpg) | [Opening](previews/sweep/404-mobile.jpg) |
| Image inspection | [Fit](previews/sweep/image-inspector-desktop.jpg) | [Detail](previews/sweep/image-inspector-mobile.jpg) |

[All desktop openings](previews/sweep/desktop-openings.jpg) · [All phone openings](previews/sweep/mobile-openings.jpg). Full-page captures and responsive layout observations are also retained in `docs/previews/sweep/`.

## Updating the work

Edit facts in `src/app/data.ts`, narrative/captions in `src/app/case-studies.ts`, and hero/gallery/next-project choices in `src/app/project-presentation.ts`. Register optimized media in `src/app/image-manifest.ts`. Run `node scripts/generate-project-social.cjs` when changing a case title or hero; the editable SVG masters and PNGs live in `public/brand/projects/`.

Run `npm run dev` for local editing, or `npm run build` followed by `npm run start` for a production preview. Stop a running development/production process before rebuilding so they do not share `.next` output.

The most valuable next material is a specific owned decision with its rejected alternative, approved before/after states, exact project delivery dates, or outcome measurements with context. UGG feature-specific captures and an approved Apple Pay flow would add stronger evidence. Those missing facts have not become public claims. Award selection remains an editorial judgment; this sweep establishes the implemented quality and the checks actually performed.
