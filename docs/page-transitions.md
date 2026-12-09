# Page transitions

The selected project title and visible artwork carry into the case study. A 460 ms transition uses the existing registration-corner detail; the outgoing page fades in 100 ms and the new page enters over 400 ms after a 60 ms offset. The header has a separate snapshot when visible. Direct visits and reloads have no intro animation. Below-fold artifacts are not pulled into the viewport: on phones, the visible title and page composition carry the transition.

## Implementation

- `src/app/transitions.css`: native cross-document opt-in, timing, artwork clipping, registration corners, reduced-motion opt-out.
- `src/app/page-transition-script.ts`: early head listeners name only the relevant visible project elements. Incoming names clear after capture; all state clears after completion, including skipped transitions and BFCache restoration. No router interception, artificial waits, history manipulation, or animation dependency.
- `src/app/components/PageLink.tsx`: real anchors for document navigation. Same-page hashes, modified clicks, downloads, and browser back keep native behavior.
- Homepage and case markup use `data-project-title` and `data-project-artwork`. When adding projects, mark the corresponding title/artwork with the project ID. Only the largest visible candidate receives a snapshot name.

The existing Next.js static routes remain in place. This deliberately uses document navigation rather than experimental React/Next transition support. Unsupported browsers retain ordinary navigation; reduced motion opts out through CSS and a defensive script guard. No browser support polyfill is loaded.

Primary references: [Chrome's cross-document transitions guide](https://developer.chrome.com/docs/web-platform/view-transitions/cross-document), [MDN pagereveal lifecycle](https://developer.mozilla.org/en-US/docs/Web/API/Window/pagereveal_event), and [MDN CSS opt-in](https://developer.mozilla.org/en-US/docs/Web/CSS/@view-transition).

## Verification

- Production build, lint, type checking, full site checks, and `git diff --check`.
- `npm run check:transitions`: ten isolated script behavior checks covering incoming/outgoing lifecycle, duplicate/offscreen selection, missing APIs, reduced motion at entry and during travel, and rejected promises. These tests do not simulate browser rendering.
- Chrome desktop at 1440 × 1000: all four featured project links and browser back, plus case-to-next-case navigation. Live snapshot groups for both title and artwork were confirmed; their computed duration was 0.46 seconds. Slow playback was used to inspect the in-flight composition, then reset.
- Phone layout at 390 × 844: Inkfire keyboard entry, PGA → Groove → ASICS, mobile menu → contact, back/forward restoration to the source card, no horizontal overflow, and removal of temporary snapshot names. ASICS was also checked at 320 × 844.
- Reduced motion was emulated in Chrome: project navigation completed with `animation-name: none`, no registration overlay, and no transition state. Emulation was reset.
- Second creative pass shortened the outgoing text fade and limited Inkfire's artwork snapshot to the garment study itself, avoiding movement of its explanatory text.

This is a Chrome browser review, including responsive emulation, not a physical iPhone/Safari test. Safari and other browsers use their own native implementation where supported; ordinary navigation is the fallback. Early motion-review frames in `docs/previews/transitions/pga-motion-*.jpg` were captured at 25% playback before the final shorter text fade; they are diagnostic frames, not resting-page designs.
