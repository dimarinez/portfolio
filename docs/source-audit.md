# Portfolio source audit

Reviewed on 2026-12-08. This is an internal handoff, not public site copy.

## Evidence reviewed

- `src/app/data.ts`: existing published project descriptions, roles, contributions, client/team credits, dates, gallery selections, and external links.
- `public/Dillon_Marinez_Resume_2026.pdf`: both pages, extracted with `pdftotext`.
- `src/app/page.tsx`: existing navigation, contact and résumé links. Project details currently open as client state modals; there are no dedicated project URLs or URL-driven modal states to preserve.
- Existing image assets inspected as a contact sheet, with Inkfire personalization and PGA final booking enlarged.
- Repository state began clean. No project source from client repositories was consulted or imported.

## Recommended editorial selection

### Feature: Inkfire — artwork becomes production data

The most distinctive visual artifact and the clearest recent full-stack ownership. The five original PNGs are 3840 × 2400 and large enough for purposeful close inspection. The template workspace shows the finished front/back garment alongside editing controls; the personalization editor shows names/numbers, guides, positions, and production export in one workspace. These should be displayed at large scale, with a close crop of the garment as the opening image and the complete application screenshot in the case study.

Supported first-person copy:

> I led the React, Django, and data architecture for Inkfire, a production workspace for REN Athletics. I designed live garment-personalization tools and automated artwork validation and production files. The work brought templates, personalization, assets, orders, and production output into one workspace.

Credit: “Built for REN Athletics through Elyon Technology. Screens use local test data.” Preserve that exact substance with every full screenshot. Existing data supports React, TypeScript, Django, PostgreSQL. The résumé independently supports frontend architecture, multistep style wizards, SVG/PDF previews, order review, roster validation, and asynchronous print validation. It does not independently establish backend ownership, but the existing portfolio explicitly does.

Credible owned decision: treating personalization and production validation as parts of the same workflow, with artwork preview and editable roster properties visible together. Source-supported implementation includes SVG/PDF preview and asynchronous print validation. Do not claim a particular validation queue, state machine, undo model, server architecture, performance gain, or print-error reduction without further evidence.

Strong signature-interaction opportunity: an original, explicitly labeled illustrative reconstruction of a jersey preview. Changing a number or name updates both the garment and an adjacent data view. A finished/artwork view and structure/guide view reveal the relationship between the thing a designer sees and the data production needs. This is a new portfolio demonstration, not recovered production code. It can communicate ownership more truthfully than inventing production breakpoints.

### PGA TOUR Superstore — one booking journey across three systems

The strongest supported customer-facing integration story. The résumé says Dillon led the React appointment-booking application integrated with Salesforce B2C Commerce and uSchedule. The portfolio names accessible fittings/lessons flow and the Capgemini delivery team.

Supported first-person copy:

> I led the React booking experience and connected Salesforce Commerce Cloud with uSchedule. Customers could choose a lesson or fitting, find a date and time, review the appointment, and receive a confirmation within a responsive storefront experience.

The flow is visually evidenced, not inferred: `pga-2.png` service selection; `pga-3.png` calendar; `pga.png` nearby-store selection; `pga-4.png` review; `pga-5.png` confirmed appointment. The review shows lesson, store, date/time, instructor, and pay-in-store information. The imagery currently exists at 1834–3358 px widths. Use sequential framed crops of the right-side booking pane; preserve one complete storefront screenshot for context.

Credit: “Built with the Capgemini delivery team.” Role: Senior Full Stack Developer, 2021–2025 (employment range; exact project dates are not established).

Credible owned work: the React application and integration between the storefront and scheduler. The exact architectural decision process is not recorded. Safe explanation can state that booking data from a scheduling service needed to become a coherent storefront flow. Avoid claiming personally selected React, designed the UX, invented API contracts, handled race conditions, reduced abandonment, or improved conversion.

### Groove Motive Records — a catalogue you can enter

The clearest personal design-and-engineering authorship. Existing portfolio and résumé support lead design/frontend ownership of an immersive 3D music experience in React, Three.js, GSAP. Existing screenshots show gallery entry, release archive, events, video, and About.

Supported first-person copy:

> I designed and built the core site for Groove Motive Records, including an interactive WebGL listening room. I brought releases, events, and video into a responsive visual system, giving the label a catalogue people could explore as a place.

Credit: “Independent client work through Chize LLC.” Existing approved link: `https://www.groovemotiverecs.com/`. Screens are 1272–1280 × 716–720; avoid expanding beyond their useful resolution. Use the gallery image as a large, immersive scene, and release covers as a second editorial rhythm. Do not fabricate visitor growth, listening engagement, or accessibility of the WebGL experience.

### ASICS — regional differences, shared form behavior

The strongest design-system-adjacent story. Both sources support dynamic Next.js forms, Contentstack, Material UI, reusable component and validation patterns. Portfolio adds React Hook Form and contact/warranty use cases. Screens are 3216–3286 px wide and show form fields and help center.

Supported first-person copy:

> I built dynamic contact and warranty forms with Next.js and Material UI, connecting regional content through Contentstack. Shared validation and interface patterns made those flows easier to adapt across markets.

Credit: “Built with the Capgemini delivery team.” Do not claim a migration from legacy components into a new design system. The user supplied that as a lead, but the repository only establishes reusable patterns and frontend style-guide leadership. A new responsive form demonstration can be labeled illustrative and explain the current portfolio component's breakpoint, but cannot pretend that breakpoint came from ASICS production code.

## Additional work to retain in a concise archive

- Disney: Dillon led and validated Apple Pay integration; built reusable SFRA components; team credit is Capgemini. Best technical depth needs payment flow artifacts or an approved decision account. Existing images do not document the payment integration sufficiently for a lead case.
- UGG/Deckers: led North American pre-checkout team and reusable SFRA features across brands. Résumé names TerraCycle, StoreConnect pickup, and back-in-stock notifications. Existing screenshots are storefront views, not direct proof of those features.
- prAna: team contribution to commerce migration, publishing tools, shopping tools, editorial experiences. Avoid expanding “helped migrate” into sole migration leadership. Repository says Magento → SFCC; résumé says Columbia multi-brand → SFRA. No need to repeat the uncorroborated source-platform detail.
- There Is A Light Foundation: strong end-to-end Next.js/Payload/MongoDB authorship and publishing/grant workflows, useful alternative to ASICS if the public narrative needs more independent design work.
- Sackcloth & Ashes: custom Shopify theme, Liquid, publishing sections. Well supported, smaller scope.

## Facts and links to preserve

- Name: Dillon Marinez. Title: Senior Full Stack Engineer. Experience: 10+ years, supported by résumé and user.
- Location: Vista, California (résumé; do not infer remote/relocation availability).
- Email: `dillonmarinez@gmail.com`.
- Résumé: `/Dillon_Marinez_Resume_2026.pdf`; retain exact working path.
- LinkedIn: `https://www.linkedin.com/in/dillon-marinez-9810b6114/`.
- GitHub: `https://github.com/dimarinez/`.
- Canonical domain in current metadata: `https://www.dillonmarinez.com`.
- Old metadata claims Evara Group LLC as current employer, while current résumé/data says Elyon Technology. Remove that stale structured-data assertion or use source-backed neutral Person metadata.
- Four published applications is supported by résumé. “15+ commerce launches” appears only in the portfolio proof-point array and has no project-level verification; omit as a hero statistic.

## Publishability and evidence limits

These files were already included in the supplied public portfolio, and Inkfire explicitly identifies test data. Reusing them is within the user's rebuild request. They are not independent proof of a legal publication release. Keep original team credits, use only supplied assets, and do not import private client code or unrelated local repositories.

No numeric outcome is needed. Prefer concrete changes: one booking flow connecting systems; reusable form/validation patterns; artwork/roster/production in one workspace; an explorable record catalogue.

## Useful material Dillon could supply later

1. A short account of one real constraint and rejected alternative for Inkfire, PGA, or ASICS, including what Dillon decided personally.
2. Exact project delivery dates, especially where the portfolio currently uses employer ranges.
3. Approved production measurements with context, if desired; no public placeholder metrics.
4. A publishable ASICS before/after component example if the legacy-to-design-system migration story is important.
5. Approved Apple Pay flow diagrams or test artifacts for a deeper Disney case study.
6. Explicit client-approved screenshot selections and credit preferences for future portfolio updates.
