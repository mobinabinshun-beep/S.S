# Adrenaline Engine — Pixel Heart Vector & Motion Build 003

**Document ID:** MSS-ADRENALINE-HEART-PIPELINE-003  
**Source:** User-supplied 447 × 447 RGB reference image  
**Assets:** `assets/adrenaline-heart-pixel-red.svg`, `assets/adrenaline-heart-orbit-demo.html`  
**Status:** First-pass vector and motion candidate; runtime integration and visual acceptance pending.

## Objective
Translate the supplied pixel-art anatomical-heart sticker into a red-on-black vector asset. Remove the pale background and white sticker rim; retain the recognizable stepped silhouette and large-vessel motif; remap cyan/pink highlights into a red/crimson/pink-red palette. Present the heart upright while it pulses and continuously rotates around a vertical axis using a 2D perspective illusion.

## Source scan
- Raster dimensions: 447 × 447 pixels, RGB.
- Foreground detection isolates the dominant saturated heart region from the pale field and sticker edge.
- Approximate detected foreground bounds: x=104..342, y=50..395.
- The SVG is a stylized vector reconstruction with editable silhouette and tonal path groups. It is not a lossless per-pixel trace; the original contains detailed pixel clusters that require manual visual QA and refinement.

## Vector construction stages
1. **Foreground isolation:** discard the pale background and sticker border; retain the heart body and vessel silhouette.
2. **Silhouette:** construct a reusable closed path under `heart-silhouette`; keep the upright orientation.
3. **Color mapping:** organize the heart into seven red tonal path groups from dark burgundy to pale red-pink. The source cyan/turquoise areas are intentionally recolored.
4. **Edge finish:** add a restrained red contour glow against a near-black radial field.
5. **Pulse:** animate the grouped heart at 0.25 seconds per cycle (4 Hz). The scale change is deliberately small to preserve the pixel-art contour.
6. **Orbit:** HTML applies a continuous CSS `rotateY` loop with a six-second period (one revolution / 10 rpm) and perspective. Browser refresh rate controls actual frame delivery; 30 fps is a target, not a guaranteed fixed frame rate.

## 2D depth illusion limits
This implementation rotates a single 2D front-view vector. At side-on angles it narrows toward an edge and does not reveal genuine side/back anatomy. It is a compositing illusion, not a 3D model. A convincing full orbit requires additional authored side and rear views or a real 3D asset.

## Timing contract
| Motion | Target |
|---|---:|
| Heart pulse | 4 Hz / 0.25 s cycle |
| Full vertical-axis orbit | 6 s / 360 degrees |
| Orbit presentation | 30 fps target; browser/device dependent |

## Validation and next stages
- [ ] Compare the SVG at native and enlarged size with the source image.
- [ ] Refine contour and individual pixel-region paths against the uploaded reference.
- [ ] Check that the silhouette remains upright and centered throughout the loop.
- [ ] Check pulse phase continuity at the orbit seam.
- [ ] Review 0°, 45°, 90°, 135°, 180°, 225°, 270° and 315° views; add real side/rear artwork where needed.
- [ ] Verify reduced-motion behavior and target-device performance.
- [ ] Validate the Adrenaline runtime asset contract before integration.

## Files
- `assets/adrenaline-heart-pixel-red.svg`: XML SVG vector source, red palette, named stages and 4 Hz pulse.
- `assets/adrenaline-heart-orbit-demo.html`: standalone black-stage demo with continuous CSS Y-axis orbit.
