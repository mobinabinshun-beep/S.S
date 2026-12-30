# Adrenaline Engine — Reference Heart Vector & 120-Frame Motion Plan

**Document ID:** MSS-ADRENALINE-HEART-REFERENCE-120F-001  
**Status:** Vector asset updated; animation hierarchy corrected; runtime integration pending  
**Source:** User-supplied 447 × 447 pixel-art heart  
**Canonical vector:** `assets/adrenaline-heart-pixel-red.svg`

## 1. Visual source lock
- Preserve the upright pixel-art heart silhouette and its recognizable internal vessel/highlight arrangement.
- Remove the pale background and white sticker contour.
- Render the heart in red/crimson/pink-red tones over pure black.
- Keep the image as one upright heart; no labels, UI, or unrelated scene objects.
- Preserve the pixel-art contour language while adding restrained 2D shading for a semi-realistic, pseudo-3D appearance.

## 2. Scan and vector stages
1. **Foreground isolation:** identify the saturated heart pixels and reject the pale background and white sticker border.
2. **Silhouette trace:** preserve the outer heart contour as a reusable closed SVG path.
3. **Color segmentation:** separate the internal red-value regions into editable SVG layers; map cyan source values to red highlights rather than retaining cyan.
4. **Depth compositing:** combine myocardium gradients, dark edge/shadow, highlight overlays, pixel-grid texture, and restrained red glow.
5. **Motion rig:** place the vector artwork beneath two independent transform groups: `motion-orbit` and `motion-pulse`.
6. **Loop validation:** confirm the orbit returns to its starting pose and the heartbeat phase is continuous at the loop seam.

## 3. Motion contract
- **Master loop:** 4.0 seconds.
- **Timeline:** 120 sampled frames.
- **Playback target:** 30 FPS.
- **Orbit:** one complete 360° yaw around the vertical axis per master loop; keyframe sampling is 3° per frame.
- **Pulse:** 4 cycles per second, i.e. 16 pulses per four-second orbit.
- **Pulse profile:** compact expansion, recoil, and settle; the orbit and pulse are independent nested animations.
- **Reduced motion:** honor `prefers-reduced-motion` by disabling both animation tracks.

## 4. HTML preview
`docs/adrenaline-heart-preview.html` hosts the SVG against a black field with perspective and responsive sizing. The SVG remains the canonical animation source; the HTML wrapper does not duplicate its geometry.

## 5. XML / SVG acceptance
- SVG is well-formed XML.
- The 447 × 447 coordinate system and original upright composition are retained.
- Background is black; heart palette is red-only.
- Sticker/background pixels are not rendered.
- The SVG contains editable path and tonal layers.
- Both animation IDs exist and are attached to the vector group.
- Orbit metadata: 120 frames, 30 FPS, 4-second loop.
- Pulse metadata: 4 Hz, 16 pulses per orbit loop.

## 6. Engineering boundary
This is a 2D vector animation using perspective transforms, width compression, shading, and layered highlights to suggest 3D rotation. It is not a true 3D mesh and cannot reveal unseen anatomy. Browser transform behavior and integration with the Adrenaline runtime scheduler remain acceptance tasks; no undocumented runtime API is assumed.


## 7. Visual fidelity pass — version 2.2.0

Canonical SVG updated in commit `74ea3c19a5efe7d873f0b07a6c7fb0cbac856d08`.

- Preserved the original 447 × 447 coordinate system and stepped outer silhouette.
- Added editable pixel-anatomy regions for the superior vessel branches, aortic/pulmonary outflow forms, right-side ventricular highlight mass, central myocardium planes, inferior apex shading, and branching coronary surface detail.
- Kept the palette strictly red/crimson/pink-red on black; the cyan regions in the source are represented by luminance-matched red highlights.
- Retained the 120-step, 30 FPS, four-second orbit and independent 4 Hz pulse tracks.
- Updated asset metadata to version 2.2.0.

**Fidelity note:** the SVG is a hand-refined vector reconstruction guided by the supplied raster reference. Exact 100% pixel identity is not asserted; pixel-perfect matching requires direct pixel-difference review against the original raster at its native dimensions. The added anatomical planes are visual interpretations, not a medical segmentation.
