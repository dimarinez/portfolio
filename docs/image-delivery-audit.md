# Image delivery quality audit

Read-only implementation and source-asset audit, December 2026. No app code or source images were changed by this audit. Recommendations describe the repository at the start of this imagery pass.

## Finding

Most of the supplied examples already contain substantially more usable detail than the inline case studies deliver. The current pipeline first downsizes the originals to a 2000px-wide lossy WebP, then hands that WebP to Next Image for another resize and lossy encoding at quality92. Increasing the second quality setting cannot restore detail lost in the first step.

The installed Next15.5.24 optimizer uses `withoutEnlargement:true`. A srcset URL requesting3840px from a2000px rendition therefore still returns only2000px. The browser can ask for a retina image without actually receiving enough original pixels.

## Actual source measurements

Measured with Sharp metadata and in-memory full-resolution WebP encodes (`lossless:true, effort:6`). KB below are rounded KiB.

| Example | Original width | Original PNG | Full lossless WebP | Current rendition |
| --- | ---: | ---: | ---: | --- |
| ASICS email form |3286|60KB|45KB|2000px,44KB lossy |
| ASICS contact fields |3216|50KB|30KB|2000px,38KB lossy |
| Disney payment |3232|107KB|79KB|2000px,60KB lossy |
| Disney shopping bag |3334|114KB|92KB|2000px,50KB lossy |
| prAna checkout |3350|98KB|73KB|2000px,59KB lossy |
| Inkfire personalization |3840|515KB|200KB|2000px,81KB lossy |
| Inkfire template |3840|421KB|169KB|2000px,78KB lossy |
| PGA review |2378|218KB|180KB|2000px,54KB lossy |
| prAna product |3360|333KB|277KB|2000px,50KB lossy |
| UGG listing |3356|211KB|178KB|2000px,60KB lossy |
| Sackcloth product |3328|651KB|595KB|2000px,111KB lossy |

The text-heavy ASICS, Disney checkout/bag, and prAna checkout images compress particularly well losslessly. Their full-resolution lossless counterparts are a better quality/size tradeoff than the existing downscaled lossy images. Inkfire retains only27% of its original pixel count in the current inline rendition; most enterprise/storefront screenshots retain roughly35–39%.

## High-DPR implications

At a1440px viewport, the feature frame contains an image approximately1255CSSpx wide. A2× display needs about2510source pixels. At the maximum1560px wrapper with70px total frame padding, the image is1490CSSpx wide and needs2980pixels for2×. The2000px inline ceiling is therefore visible on common retina desktops even though the large original is available in the inspector.

At390px phone width, the hero is approximately362CSSpx wide. Its2000px rendition has enough pixels even for3×. Small enterprise text on phones is mostly a composition problem, not a resolution problem: give the useful interface panel a deliberate detail treatment while preserving the full capture.

## CSS crop resolution bug

The PGA flow strip sets a3:4 desktop image box and `object-fit:cover`, but the service screenshot is3356×1726, a1.944:1 source. Covering that box scales the entire image to approximately2.59times the visible card width. `sizes="30vw"` describes the visible box, not the much wider bitmap being cropped. A source selected for a432px card is magnified to roughly1119CSSpx before cropping.

Prefer a source-grounded panel crop with its full original still available in the inspector. If retaining CSS cover, account for the crop factor when supplying sizes: approximately78vw desktop and131vw phone for the service capture (phone box4:3). The calendar source1834×1730 has a smaller desktop cover factor, approximately1.41. Do not apply the service factor indiscriminately to every step. The confirmation already has a purpose-built preview and should retain its own source dimensions.

## Which projects need a new capture

- **Groove Motive:** originals are1272–1280px wide JPEGs. They are approximately1× at the current large hero size, so genuinely sharper large imagery requires a fresh screenshot. Upscaling or higher WebP quality cannot add missing detail. The paired gallery at roughly637CSSpx is close to a2× match already.
- **There Is A Light:** originals1728×997 JPEG. Better than Groove but still below2× at a large desktop hero. A clean fresh capture would help.
- **ASICS, Inkfire, Disney, prAna, UGG, Sackcloth:** existing originals generally3216–3840px wide; prioritize preserving those pixels and reducing encoding generations before seeking replacement examples.
- **PGA:** review is2378px wide and calendar1834px; the other screens are around3350px. Target useful crop regions and avoid falsely implying a high-resolution whole-screen source where none exists.

Fresh captures from a live client site should be labeled as current views/context where the present site may have changed since Dillon's implementation. Do not introduce new feature-ownership claims based solely on a current screenshot.

## Recommended implementation order

1. Feed the original full-resolution capture into a single responsive optimizer, or regenerate full-resolution lossless WebP masters for supplied PNGs. Do not feed a2000px lossy intermediary into a second lossy encoder.
2. Consider serving the small text-heavy lossless masters directly: ASICS complete form is45KB at3286px and contact fields30KB at3216px. That can be both sharper and smaller than the current path. Preserve width/height and lazy loading.
3. For larger photographic captures, retain responsive delivery and compare actual delivered bytes at the relevant CSS width and DPR. Avoid defaulting every image to the largest original on a phone.
4. Fix PGA's crop-aware delivery or create accurate panel previews; label detail crops and retain full originals.
5. Recapture Groove and There Is A Light at useful desktop resolution and make careful phone-specific compositions from authentic source content.
6. Browser-verify `currentSrc`, `naturalWidth`, rendered width, and DPR together. A large requested `w` alone does not prove the response contains that many pixels. Inspect a representative form-label edge and the full composition at native display scale.

The dialog already loads the original file directly only when opened. Its1:1 mode is not limited by the2000px manifest. The immediate quality problem lies in the inline rendition path and crop sizing, not the inspector's original source.
