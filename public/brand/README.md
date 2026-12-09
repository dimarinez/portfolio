# Dillon Marinez identity assets

The lettering and monogram are original editable SVG path geometry. No font installation is required to display the wordmarks or marks.

- `wordmark.svg` — ink version, 210 × 40 viewBox; original modular lettering, designed for a 180–210 px header.
- `wordmark-black.svg`, `wordmark-white.svg` — monochrome alternatives.
- `mark.svg`, `mark-black.svg`, `mark-white.svg` — compact DM monogram.
- `favicon.svg` — orange tile with optically reinforced strokes.
- `favicon-16.png`, `favicon-32.png`, `favicon-180.png`, `favicon-192.png`, `favicon-512.png` — raster sizes for browser/app metadata.
- `social.svg`, `social.png` — editable and raster 1200 × 630 sharing card. Social SVG keeps editable text; the PNG is the dependable sharing asset.
- `docs/previews/brand-inspection.png` — visual comparison of the 180 px header, 16/32 px favicons, large mark, and inverse wordmark.
- `scripts/generate-brand.cjs` — regeneration source using the repo's Sharp dependency. Run `node scripts/generate-brand.cjs` from the repository root.

The construction rule is a squared stroke with an open D seam and a pointed M valley. The seam and registration corners connect the identity to garment pattern boundaries and the site's inspectable artifacts. The name remains legible at the mobile header size; the simplified reinforced favicon retains its silhouette at 16 px.

Palette: porcelain `#f1f2ec`, ink `#20211e`, signal orange `#fa4b2b`, acid `#d9f275`. Use ink or white for ordinary wordmarks. Orange identifies active controls; acid belongs to working surfaces. Body/display type is the repository's PP Neue Montreal family.

Visual QA completed by rasterizing and viewing `docs/previews/brand-inspection.png` and `social.png`. A first draft clipped the final letter at the right edge; its viewBox spacing was corrected before delivery. Both monochrome variants and the final Z are present in the inspected version. All SVG strokes and glyph paths remain editable.

Project sharing cards live in `projects/`: one 1200 × 630 PNG and self-contained editable SVG per case study. Each combines the original identity with the project title and its curated lead artifact. Regenerate with `node scripts/generate-project-social.cjs`. Eight SVGs use editable vector diagrams with the embedded site font. Groove Motive retains its real listening-room image. Text, vector geometry, and the identity remain editable.
