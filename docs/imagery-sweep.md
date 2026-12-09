# Project imagery sweep

Reviewed all 46 original project captures and their 46 WebP derivatives on December 8, 2026. Contact sheets were inspected locally with Sharp and image viewing; this document records asset findings and art-direction recommendations, not browser-test results. The browser sweep is handled separately.

## Integrity checks

- All 46 originals open successfully, and all 46 WebP files match the dimensions in `src/app/image-manifest.ts`.
- Every derivative preserves its source aspect ratio within 0.05%, accounting for integer rounding. No accidental stretching was found in the assets.
- SHA-256 checks found no byte-identical original images. Some captures repeat the same product or campaign photography, as noted below.
- Screenshots are real interface captures, not newly invented product renders. Inkfire's working illustration is separately and appropriately labeled a reconstruction.
- The generic project figure uses intrinsic dimensions and exposes the original through “Inspect full image.” This is a sound baseline. A desktop screen reduced to a phone's width is still an overview; its small labels cannot become readable simply by increasing file resolution.

## Highest-priority findings

1. **Use the product interface as the lead artifact on archive pages.** UGG, Disney, prAna, and Sackcloth currently fall back to generic marketing homepages. Each has a more specific product/listing capture that better supports the engineering story.
2. **Curate galleries explicitly instead of relying on array order and `.slice()`.** The current selection omits There Is A Light's grant process and Disney's shopping bag. Both are useful evidence. Inkfire's order workspace is also omitted, although it offers a different kind of evidence than another garment view.
3. **Keep captions literal.** Disney's checkout shows PayPal selected, not Apple Pay. There Is A Light's `scholar-story.jpg` shows a testimonial and “Our Mission,” not an individual scholar profile. PGA's `pga.png` shows nearby-store selection, not time-slot selection.
4. **Use a complete ASICS form as the lead.** `asics-2.png` shows the full “Send ASICS an email” task and the send button; `asics.png` is an upper excerpt of another contact-information form.
5. **Decouple layout from narrative availability.** The current `slug === "groove-motive" || !study` condition makes adding a case-study narrative silently change archive galleries from two columns to one. Gallery layout should be an explicit art-direction choice.

## Curated image plan

The following plans identify a lead and two to four supporting images where that many distinct, useful sources exist. Exact source paths are retained so new derivatives do not break the full-resolution link.

### Inkfire

**Lead:** `/projects/inkfire/personalization-editor.png`.

This is the strongest artifact: coordinated front/back garment views, row selection, and editable personalization settings in one working surface. Preserve the relationship between the garment canvas and the settings panel. The editable live reconstruction supplies the readable phone experience; do not claim the screenshot itself is fully legible at phone size.

**Supporting:**

1. `/projects/inkfire/template-workspace.png` — “Template workspace with the garment preview, size rows, and reusable library settings.”
2. `/projects/inkfire/paired-garment-workflow.png` — “Jersey and shorts views alongside the same order and personalization controls.”
3. `/projects/inkfire/order-management.png` — “Orders workspace connecting production records with templates and library resources.”

`font-library.png` is a genuine administrative surface, but the largely empty table is less visually useful than the three above. Keep it available as source material, not as a mandatory gallery item. The order-management capture is similarly sparse: display as secondary context, not as a second hero. The canvas/settings relationship is the story worth enlarging.

### PGA TOUR Superstore

**Lead:** `/projects/pga-4.png` — “Booking review with the selected lesson, location, instructor, date, time, and payment information.”

**Supporting:**

1. `/projects/pga.png` — nearby-store selection.
2. `/projects/pga-2.png` — service choice and pricing.
3. `/projects/pga-3.png` — calendar/date selection.
4. `/projects/pga-5.png` — booking confirmation.

The current service → date → confirmation strip is purposeful. Keep the first two crops on the right-hand workflow panel and the confirmation crop on the confirmation message. The original confirmation is a different page composition, so applying the same right-aligned crop as the booking drawer loses its content. The dedicated `/images/pga-confirm.webp` addresses this distinction. Do not repeat the same images at full size below the strip. The gallery's separate nearby-store view adds a useful earlier step. The generic golf-equipment homepage adds little.

### ASICS

**Lead:** `/projects/asics-2.png` — “The email contact form, from subject and customer details to message, verification, and submission.”

**Supporting:**

1. `/projects/asics-1.png` — “Help Center routes customers toward the appropriate support task.”
2. `/projects/asics.png` — “Contact-information fields from a second form in the shared interface.”

Do not call the second screenshot a warranty flow without additional source evidence. The full form is broad and whitespace-heavy. Keep it large on desktop; on mobile, let the three-part responsibility diagram and concise captions carry the story, with the original available for inspection. A detail crop could show the repeated field components, but should be explicitly labeled as a detail and preserve the full capture link. The footwear marketing homepage is unrelated to the demonstrated forms and can be omitted.

### Groove Motive

**Lead:** `/projects/groove-motive/hero.jpg` — “The Listening Room entry: release artwork becomes the room's visual structure.”

**Supporting:**

1. `/projects/groove-motive/gallery-controls.jpg` — “Entry instructions explain how to move, look, listen, and collect.”
2. `/projects/groove-motive/releases.jpg` — “The release index provides direct access to the catalogue.”
3. `/projects/groove-motive/events.jpg` — “Event listings combine dates, editorial information, and ticket or recap links.”
4. `/projects/groove-motive/videos.jpg` — “A video feature connects the catalogue to the label's live events.”

The current image selection is appropriate. The controls overlay and the releases index explain the relationship between the experiential room and direct navigation; give those two room to be read. Events and video can sit side by side on desktop. `about.jpg` is optional context and does not establish another interaction. Originals are only 1272–1280 pixels wide: avoid huge upscaling and do not imply that a higher-resolution original exists. Captures include real viewport clipping and scrollbars; these are source characteristics, not layout defects in this portfolio.

### UGG

**Lead:** `/projects/ugg.png` — “A footwear listing with category filters and product cards.”

**Supporting:**

1. `/projects/ugg-1.png` — “The Goldstar Regenerate campaign within the UGG storefront.”
2. `/screenshots/ugg.png` — “A seasonal UGG homepage campaign.” Optional: omit if two campaign views make the story feel repetitive.

The product listing better introduces storefront work than a campaign hero. Only three captures are available, and none visibly demonstrates a pickup flow or TerraCycle integration, so avoid captions claiming that evidence. `ugg-1.png` includes a bottom-left hover-URL strip and a bottom-right virtual-assistant overlay; the seasonal screenshot also contains the assistant. Prefer a transparent detail crop or preserve the source capture. Do not edit away genuine product UI and present it as an original capture. If retaining only one supporting campaign, the page has one strong lead and one honest supporting artifact; adding images for volume would weaken it.

### prAna

**Lead:** `/projects/prana-2.png` — “The Furrow Short product page with color, size, and purchasing controls.”

**Supporting:**

1. `/projects/prana.png` — “The women's clothing category with category choices and merchandise.”
2. `/projects/prana-3.png` — “Checkout contact and shipping fields beside the order summary.”
3. `/projects/prana-1.png` — “The men's shorts listing with filters and product cards.” Optional, if needed to show the listing system.

The two category/listing captures partly repeat the same evidence. A tighter category → product → checkout sequence is more useful than displaying all five. The marketing homepage can be omitted. A phone crop of the product page should retain both the image and purchase controls, or clearly identify itself as a single-panel detail; avoid cropping out the controls that make this an engineering artifact.

### Disney Store

**Lead:** `/projects/disney-3.png` — “A personalized Cars beach towel product page with the personalization field visible.”

**Supporting:**

1. `/projects/disney-1.png` — “A themed wishlist within the storefront.”
2. `/projects/disney-4.png` — “The shopping bag and the next step into checkout.”
3. `/projects/disney-2.png` — “The checkout payment interface with PayPal selected.”
4. `/projects/disney.png` — “An apparel category with product cards and filters.” Optional, broader storefront context.

The Star Wars campaign homepage is generic context and need not lead this engineering case study. The checkout capture does not prove Apple Pay: its visible payment choices include PayPal, card, and Click to Pay. Keep claims about Dillon's documented Apple Pay work in the narrative and explicitly identify this image as general checkout context. The current ordered `.slice(0, 4)` omits the bag capture, which is more consequential to this story than a generic category view.

### There Is A Light

**Lead:** `/projects/there-is-a-light/hero.jpg` — “The foundation's homepage connects its education mission with people and programs.”

**Supporting:**

1. `/projects/there-is-a-light/grant-process.jpg` — “The grant application process, with application steps and the beginning of the form.”
2. `/projects/there-is-a-light/scholar-archive.jpg` — “A browsable collection of scholar videos and stories.”
3. `/projects/there-is-a-light/impact-feature.jpg` — “An editorial feature combining story, imagery, and video.”
4. `/projects/there-is-a-light/mission.jpg` — “Program information organized into clear pathways.”

`scholar-story.jpg` is actually testimonial plus “Our Mission.” It overlaps the mission theme and can be omitted in favor of the grant process. The current gallery slice drops that process image, even though it is the best concrete workflow artifact. Impact figures shown inside the captured organization website are organizational claims; do not reuse them as measured outcomes of the development work.

### Sackcloth & Ashes

**Lead:** `/projects/sackcloth.png` — “The Yellowstone Teal blanket product page with product imagery and purchase details.”

**Supporting:**

1. `/projects/sackcloth-3.png` — “The cart drawer keeps the selected blanket and additional products in view.”
2. `/projects/sackcloth-2.png` — “The local-impact story connects the purchase with the brand's donation model.”
3. `/projects/sackcloth-1.png` — “The About page explains the brand's founding story.” Optional.

The original dark landscape homepage and About screenshot reuse the same landscape. Showing both creates a visual repeat without adding evidence. The product page's saturated blanket image is more distinctive and the cart drawer supports the commerce story. The homepage also contains a diagonal promotional tab; it is part of the captured UI and should not be mistaken for a portfolio bug. On phones, use the product image as a large overview and let the cart detail be the second visual beat.

## Mobile and presentation guidance

- Preserve natural screenshot aspect ratios for full captures. Use responsive detail crops only where they explain a particular control or relationship, not to fill an arbitrary card shape.
- Keep “Inspect full image” comfortably tappable. That link is especially important for dense enterprise UI but should supplement a readable caption and illustration, not substitute for them.
- Avoid mobile galleries containing four consecutive unreadable desktop screenshots. One complete overview plus carefully chosen details is more convincing.
- Explicitly separate evidence of a shipped interface from general storefront context and the Inkfire reconstruction.
- A visual artifact should earn its place by revealing a new decision or state. The strongest per-project sequence is often three images rather than every source file.

## Materials that would strengthen a later pass

- UGG captures of the personally implemented pickup or TerraCycle paths.
- Disney capture showing the actual Apple Pay path, with approved test data.
- ASICS confirmation of which source capture belongs to which form type, plus a matching regional or validation state if publicly shareable.
- Higher-resolution Groove Motive captures if a future layout requires true full-bleed imagery above 1280 CSS pixels.
- Phone captures of the shipped product flows, where available. These would provide better evidence of responsive product behavior than cropping desktop screens.
