# Image art direction from the supplied examples

Reviewed the original project captures locally, not through a browser, on December 8, 2026. This document proposes presentation changes; it does not claim new product behavior or identify new ownership. The application files and public assets were not changed by this audit.

## Main finding

Most supplied originals are already high resolution. Their detail gets lost because a full desktop interface is reduced to a single phone-width image. The strongest improvement is a context image followed by a deliberate detail from that same capture. Label the detail as a crop of the original desktop capture, and keep the uncropped original in the inspector.

Do not render every original in a tall frame with `object-fit: cover` and a common center position. Their useful regions differ substantially. Do not invent missing interface states, paint away real UI, or upscale a small image and describe it as higher-resolution evidence.

## Precise crop plan

Coordinates below are **source pixels**, ordered **x, y, width, height**, measured against the original files in `public/projects/`. They are intended for code-native clipping or an explicit crop rendition that retains the original inspection link. They should not be interpreted as a responsive product screenshot.

| Project | Original source and dimensions | Recommended detail rectangle | What it reveals |
| --- | --- | --- | --- |
| Inkfire | `inkfire/personalization-editor.png`, 3840×2400 | Controls: `3120,700,720,870`; artwork companion: `1380,200,1280,1100` | The exact Player Number section, with Front Number X/Y placement and letter spacing. The controls crop has clean section boundaries and is legible at 360 CSS px. Pair with the upper front/back artwork pieces, keeping the full workspace as context. |
| PGA | `pga-4.png`, 2378×1732 | `1189,0,1189,1732` | The complete booking drawer, including selected service, store, date/time, instructor, payment and Confirm and book. This is the strongest immediate phone improvement. |
| ASICS | `asics-2.png`, 3286×1702 | `1150,110,1680,1580` | The actual email task from heading through fields and Send Message; removes irrelevant empty left margin and peripheral floating widgets by cropping the region, without retouching. Keep the full source accessible. |
| UGG | `ugg.png`, 3356×1696 | `140,340,1560,1290` | Two product cards with image, product name, ratings, price, color choices and wishlist affordance. This is storefront context, not proof of pickup/TerraCycle work. Avoid a third partially cut card at the right edge. |
| prAna | `prana-2.png`, 3360×1728 | `1860,560,1250,1168` | Price, color, size availability, inseam, size guide and Add to Basket. The source itself ends at the lower purchase control, so preserve that limitation; do not imply a complete product page. |
| Disney | `disney-3.png`, 3354×1672 | `2200,405,1154,1267` | Product information, the personalization text input and quantity controls. A useful detail paired with the product photography overview. It does not show Apple Pay. |
| Sackcloth | `sackcloth-3.png`, 3246×1720 | `2375,0,871,1720` | The complete cart drawer: current item, quantity, gift note, related product and Checkout. It is more useful for the engineering story than a second landscape image. |
| There Is A Light | `there-is-a-light/grant-process.jpg`, 1728×997 | `320,145,1090,690` | Heading and three grant-process steps. The card text is still small at phone width; this source should preferably be recaptured before aggressive enlargement. Keep the full workflow image for context. |
| Groove Motive | `groove-motive/releases.jpg`, 1272×716 | Do not enlarge the old crop as a final deliverable. A bounded detail of the second release would be approximately `450,65,390,630`. | The existing original is too small for a large DPR2 detail. Recapture the live release view and room before deriving phone details. |

The PGA, ASICS, Inkfire-controls, prAna, Disney, and Sackcloth proposals were rendered into local QA sheets and inspected. Temporary review images: `/tmp/art-group0.png` through `art-group2.png`, `/tmp/art-secondary.png`, `/tmp/art-crops.png`, `/tmp/art-detail-fix.png`, and `/tmp/inkfire-controls-final.png`. The temporary sheet includes discarded first-draft crop variations; the table above is the refined recommendation.

## Hero treatment

- **Inkfire:** retain a complete workspace as the desktop hero so the relationship between roster, canvas and controls remains visible. Add the number-controls detail beside a garment detail. On phones, show the overview and then the useful control detail at full content width. The existing live illustration is the readable interaction; do not suggest these screenshots are interactive production code.
- **PGA:** make the right-hand review drawer the readable foreground artifact, with the full storefront capture available as context. The supplied source makes a naturally tall, complete panel. Keep service/calendar/confirmation as a sequence, with individually deliberate crops.
- **ASICS:** lead with the complete form crop rather than a wide mostly empty page. Pair the full source with a second form's field pattern only where the caption explains why it matters. Do not label an unknown screenshot as a warranty flow.
- **UGG:** retain the full listing for brand context; enlarge two product cards for the details. A new capture of an actual contributed feature would be a stronger future artifact than another campaign shot.
- **prAna:** retain the product photo plus shopping controls as context, then give the purchase controls a dedicated detail. The fit/size behavior is the visually useful part of the supplied interface.
- **Disney:** retain the towel/personalization overview, then show the personalization controls separately. Keep the general payment screenshot contextual; it visibly shows PayPal, cards and Click to Pay, not an Apple Pay state.
- **Sackcloth:** retain the turquoise blanket product hero. Make the cart drawer a tall, readable supporting artifact; the editorial mission section can remain the contrasting wide image.
- **There Is A Light:** prioritize a fresh capture of the grant process and program/story views alongside the homepage. The workflow is stronger evidence than repeatedly showing the mission banner.
- **Groove Motive:** recapture the room and catalogue first. Its current JPEG sources are 1272–1280 px wide and already visibly soft in a close crop; there is no missing resolution to recover by changing CSS or exporting a larger JPEG.

## Implementing a source-coordinate crop in CSS

For source dimensions `W×H` and crop rectangle `x,y,w,h`, set a clipping container's aspect ratio to `w/h`; render the original with absolute width `(W/w) * 100%`, left `-(x/w) * 100%`, and top `-(y/h) * 100%`. Keep the image's intrinsic ratio and do not stretch it. The responsive `sizes` hint must describe the **expanded image width**, not just the crop container width, otherwise Next can choose a rendition that becomes blurry after clipping. Reserve the container ratio to avoid layout shift.

Example: the PGA review is exactly the right half, so a frame at ratio `1189 / 1732` can use a source image at `width: 200%`, `left: -100%`, `top: 0`. The Inkfire controls crop requires 533.33% source width, left −433.33%, top −80.46%; a dedicated high-quality crop rendition can be more economical than loading the full source for this small region.

## Recapture priorities and limits

1. **Groove Motive** — all six originals are only about 1280×720. Fresh captures offer actual new detail. Capture desktop and phone separately if the current live application is still representative of Dillon's work.
2. **There Is A Light** — originals 1728×997. Adequate for small supporting views, but a sharper wide hero/paired details benefit from fresh captures.
3. **Other projects** — originals approximately 3200–3840 px wide, except PGA review/calendar. Improve delivery and framing first. New public storefront captures may reflect later teams' changes; do not silently substitute them as evidence of historical personal contributions.

Any fresh live capture should be dated in the internal source notes and described as current live-site context where ownership of the current state is not established. Existing archived product examples retain their evidentiary value even when their imagery is less dramatic.
