# Visual storytelling direction

December 2026. This is the final direction for the case-study imagery pass and supersedes the screenshot-led presentation recommendations in `image-art-direction.md` and `image-delivery-audit.md`. Those documents remain useful records of the original image-quality findings.

## The decision

Lead with the work Dillon can explain and demonstrate. Eight case studies now open with native illustrations or working studies instead of screenshots. Groove Motive Records retains one strong capture of the actual listening room: its visual design and spatial experience are directly part of Dillon’s credited work.

The result is a hybrid portfolio, not a prohibition on images. A generic product listing can establish the client’s brand, but it does not establish who built an integration, structured a CMS, or led a shared platform. The new lead artifacts make those contributions legible. Original screens remain available as supporting evidence, opened on demand through `SourceArchive` and inspected at full resolution with `ImageInspector`.

The homepage follows the same rule: the existing working jersey study provides the opening interaction; three native `ProjectGlyph` compositions introduce Inkfire, PGA, and ASICS; Groove retains one actual project image. The site’s ink, paper, acid accents, registration lines, and structural seams unify these artifacts without reproducing the clients’ interfaces or identities.

## Research and what was taken from it

These references were reviewed during the final direction pass. They informed principles, not copied layouts or assets.

| Reference                                                                                         | What was actually reviewed                                                                     | Principle applied here                                                                                                                                    |
| ------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [Emil Kowalski — Building a toast component](https://emilkowal.ski/ui/building-a-toast-component) | The article and live “Add toast” interaction; the control was exercised.                       | Let someone experience a small, understandable behavior beside the explanation. Give a demonstration a clear beginning, action, and result.               |
| [Rauno Freiberg — Craft](https://rauno.me/craft)                                                  | The loaded grid of focused interaction studies and videos was visually inspected.              | Present a specific behavior as an artifact in its own right. A tightly framed study can communicate craft more clearly than an entire website screenshot. |
| [Bartosz Ciechanowski — Mechanical Watch](https://ciechanow.ski/mechanical-watch/)                | The explainer was visually inspected; its text and manipulable-diagram approach were reviewed. | Use an original diagram to explain a relationship that an ordinary photograph cannot reveal. Connect the visual to a precise piece of prose.              |
| [Awwwards 2020 Hall of Fame archive](https://awwwards-2020.tubikstudio.com/hall-of-fame/)         | The archive’s text was reviewed. Direct Awwwards pages were inaccessible in this pass.         | Treat a distinctive, coherent concept and memorable authored experience as the ambition; do not imitate a directory of fashionable effects.               |

The portfolio does not claim an award, a nomination, or guaranteed judging outcomes. “Awwwards ready” is an ambition for craft and coherence, not a verifiable certification.

## The nine case-study leads

| Project                     | Main narrative artifact                                                                                                             | Source basis and boundaries                                                                                                                                                                                                                                                                                                                                                 |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Inkfire                     | The working jersey illustration connects player details to garment artwork and placement guides.                                    | The supplied portfolio supports full-stack ownership, personalization, validation, and production output. The résumé also supports roster validation, SVG/PDF previews, and asynchronous print validation. The portfolio study is labeled as a reconstruction; it is not recovered production code. Original workspace captures use local test data.                        |
| PGA TOUR Superstore         | A four-stage booking study: service, availability, review, confirmation.                                                            | The portfolio and résumé establish the React application and SFCC/uSchedule integration. Original captures substantiate the journey. Sample appointments are fictional and do not call a booking API. Do not infer ownership of the original UX or API contracts.                                                                                                           |
| ASICS                       | A form study shows changing example content above shared interface and validation patterns.                                         | Sources establish dynamic contact/warranty forms, Contentstack, Next.js, Material UI, and reusable patterns. Example content is illustrative. Do not invent regional policy, production breakpoints, or a legacy-to-design-system migration.                                                                                                                                |
| Groove Motive Records       | One real listening-room capture and a direct route to the live experience.                                                          | Sources establish personal design and frontend ownership of the core site and WebGL room. Current captures are identified as December 2026 views. Additional screens belong in the source archive, not a repetitive main gallery.                                                                                                                                           |
| UGG / Deckers               | A shared-feature platform illustration and a delivery-requirements sequence.                                                        | Sources establish a multi-brand SFRA platform, team leadership, StoreConnect pickup, back-in-stock notifications, and TerraCycle work. These features are labeled across the Deckers portfolio, not all attributed specifically to UGG.                                                                                                                                     |
| prAna                       | Two facing compositions give equal weight to the shopper and the publishing team.                                                   | Sources support shopping tools, fit guides, editorial experiences, PHP/AEM publishing tools, Optimizely experimentation, and a contribution to the Columbia Sportswear SFRA migration. Do not upgrade that contribution into sole migration leadership or invent time savings.                                                                                              |
| Disney                      | A technical plate separates reusable storefront work from payment integration and validation.                                       | The résumé and portfolio support reusable SFRA components, frontend standards, Apple Pay integration, and Postman validation of payment requests/responses. The supplied screens do not prove Apple Pay behavior. The new plate does not invent payment architecture, endpoints, or test payloads.                                                                          |
| There Is A Light Foundation | A content-type index connects programs, reports, profiles, and testimonials to the public site, alongside the documented workflows. | Sources establish Payload CMS, Next.js, these content models, applications, video submissions, and donations. The illustration is a contribution map, not a schema with inferred fields or relationships. The current live homepage differs from the historical supplied capture; historical evidence is retained instead of implying authorship of an unverified redesign. |
| Sackcloth & Ashes           | Reusable editorial blocks bring product, story, and mission into one custom theme.                                                  | Sources establish Shopify, Liquid/JavaScript, reusable publishing sections, and branded interactions. The arrangement illustrates the approach; it is not an exact Shopify editor or section-schema reconstruction.                                                                                                                                                         |

Detailed source notes and missing facts remain in [source-audit.md](./source-audit.md). The public case copy should use supported qualitative outcomes rather than placeholder metrics or unverified improvements.

## Editing and extending the work

| File                                                       | Responsibility                                                                                                                                                                                                            |
| ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/data.ts`                                          | Project identity, role, team/client context, stack, credit, dates, contributions, external links, and original source-image inventory.                                                                                    |
| `src/app/case-studies.ts`                                  | First-person case titles, premise, problem, approach, result, and source captions keyed by original image path.                                                                                                           |
| `src/app/project-presentation.ts`                          | Selected supporting screens, Groove’s real hero image, outcome heading, and next-project route. The historical `hero`/`gallery` field names remain, but most cases now use those images in the optional archive.          |
| `src/app/work/[slug]/page.tsx`                             | Route-level composition: which native study leads each case, factual context, copy, source archive, outcome, and next-project handoff. The source list is deduplicated here; PGA’s sequence screens are added explicitly. |
| `src/app/components/WorkingProof.tsx` and its CSS module   | Inkfire’s original jersey demonstration, shared with the homepage.                                                                                                                                                        |
| `src/app/components/BookingStudy.tsx` and its CSS module   | PGA’s illustrative booking sequence and sample appointment data.                                                                                                                                                          |
| `src/app/components/FormStudy.tsx` and its CSS module      | ASICS’s content/interface separation study and example content.                                                                                                                                                           |
| `src/app/components/WorkMap.tsx` and its CSS module        | Five distinct native compositions for Deckers, prAna, Disney, There Is A Light, and Sackcloth. Captions and labels live with the diagrams.                                                                                |
| `src/app/components/ProjectGlyph.tsx` and its CSS module   | Compact Inkfire, booking, and shared-form compositions used in homepage project links.                                                                                                                                    |
| `src/app/components/SourceArchive.tsx` and its CSS module  | On-demand supporting evidence. Screens mount when opened; a no-JavaScript fallback links directly to originals.                                                                                                           |
| `src/app/components/ImageInspector.tsx` and its CSS module | Full-resolution original inspection.                                                                                                                                                                                      |
| `src/app/image-manifest.ts`                                | Original-path to lossless-master mapping and exact dimensions.                                                                                                                                                            |
| `src/app/globals.css`                                      | Shared palette, typography, spacing, motion tokens, and common page composition.                                                                                                                                          |
| `scripts/generate-project-social.cjs`                      | Project-sharing artwork generation. Update it when adding a project or changing its editorial identity.                                                                                                                   |

When adding a project, add its facts and narrative first, choose an artifact that demonstrates the verified contribution, and then connect that artifact in the project route. Do not rely on the default image fields to create a new native lead. Add precise captions and team credits for supporting material, and update the next-project chain deliberately.

## Source-image delivery

The manifest now contains **51 original/master pairs**. Full-resolution lossless WebP masters preserve the decoded source pixels; the generator does not crop, resize, or add another lossy encoding generation. JPEG sources retain the information their original JPEG contained—lossless conversion does not restore detail already absent from a source.

`scripts/prepare-case-images.cjs` reads the manifest, encodes its PNG/JPEG sources, writes content-hashed masters to `public/images/cases/`, and updates dimensions and paths. It does not automatically discover new files. To add an image:

1. Place the approved original under `public/projects/` or the appropriate source directory.
2. Add its original path to the manifest. For an initial entry, `src` can point to that same existing original, with its exact dimensions.
3. Run `node scripts/prepare-case-images.cjs` and review the resulting manifest and masters.
4. Add its caption and select it in the case presentation. Preserve any provenance or test-data credit.

Original files remain available for inspection. Responsive display can still use the framework’s image optimizer; the master avoids feeding it an already downsized lossy intermediary. On-demand source archives keep this evidence out of the initial visual load for the eight screenshot-free case leads.

## Local preview and verification

Start the local preview with `npm run dev`, then open the URL printed by Next.js. Production build and preview use `npm run build` and `npm run start`.

The final revision passed `npm run lint`, `npm run typecheck`, `npm run build`, `npm run check:site`, and `git diff --check`. The production build generated 16 static entries, including all nine project routes. Reported first-load JavaScript was approximately 115 kB for the homepage and 122 kB for case studies. The site check covered all nine narratives, 51 original/master pairs, source captions, sharing assets, ten pages, unique metadata, local links and anchors, image dimensions, fonts, résumé PDF bytes, sitemap/robots, and two branded 404 routes.

Browser review used the actual local production build in Chrome:

- All nine cases were inspected at 1440 × 1000 and 390 × 844. The final layout sweep also checked every case at 320 × 844: no horizontal overflow, no undersized main-content buttons, and zero initial project images on eight routes versus one on Groove Motive. Measurements are saved in `docs/previews/storytelling/layout-checks.json`.
- The PGA study was exercised from service choice through availability, review, confirmation, and reset at desktop and phone widths. Changing the service cleared an earlier appointment; review stayed disabled until a new time was chosen. Confirmation preserved the selected service, date, time, and instructor. Phone review repeats those details before the confirmation button. Step headings receive keyboard focus and scroll into view without animation.
- The ASICS Contact/Warranty switch was exercised by pointer and keyboard. Its example content changes while the shared field structure remains. The control now sits immediately above the content it changes on phones.
- Reduced-motion emulation was enabled for the PGA, ASICS, and Inkfire studies. Relevant transitions computed to `0s`; the Inkfire Pattern view remained available. Emulation and temporary viewport overrides were reset afterward.
- Homepage → ASICS → browser back and mobile case → menu → contact were exercised. The menu closed and the email link was visible at the contact destination. Direct case URLs were reviewed throughout the sweep.
- ASICS’s source archive opened three screens and removed them from the DOM when closed. Its inspector was checked in Fit, Detail, and 1:1 modes; the 1:1 image rendered at its original 3286 × 1702 dimensions. Escape closed the dialog and restored focus to the triggering image button. The inspect strip now sits below the image instead of covering it.
- A second composition pass aligned the homepage PGA/Groove visual heights, tightened the phone form-study spacing, and improved booking focus continuity. Updated desktop and phone captures are in `docs/previews/storytelling/`.

The 51 lossless masters were also compared against their originals: decoded RGBA pixels match exactly. Project-sharing assets were regenerated and visually reviewed; eight SVG masters use vector artwork and only Groove embeds a project capture.

This revision is local and has **not been deployed**. The preceding release remains live. The final local production preview was left open at `http://localhost:3000/`. This was a focused Chrome browser review and repository check, not a Lighthouse run, a physical-device test, or a comprehensive automated accessibility audit.

## Material that would strengthen future editions

- A short account of one consequential decision Dillon personally owned, including the real constraint and an alternative considered.
- Approved integration or validation artifacts for Disney, and shared-feature implementation examples for Deckers.
- Exact project delivery dates where the current dates reflect an employment period.
- Approved outcome measurements with their context, if available.
- A current approved capture or content-model artifact for There Is A Light that is confirmed to represent Dillon’s work.

Until those materials exist, keep the narrative within the verified ownership and outcomes documented in the repository.
