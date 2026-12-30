# Adrenaline Engine — Pixel Heart Reconstruction & 120-Frame Motion Plan

**Document ID:** MSS-ADR-HEART-PIXEL-120-001  
**Reference:** user-uploaded 447 × 447 RGB image (pixel-art anatomical heart sticker)  
**Asset:** `assets/adrenaline-heart-pixel-red.svg`  
**Preview:** `assets/adrenaline-heart-120f.html`  
**Status:** Vector silhouette reconstruction and browser motion prototype; visual acceptance and runtime integration pending.

## Reference scan and image constraints

- Source dimensions: 447 × 447 pixels, RGB.
- Heart foreground occupies approximately x=104–341, y=50–395.
- The white/light background and sticker keyline are excluded from the target rendering.
- The source contains magenta/red myocardium, cyan/turquoise highlights, near-black pixel outlines and pixel dithering.
- Art-direction mapping for the runtime asset: black background; all heart hues remapped to red/crimson/pink-red; retain the pixel-art contour, vessel landmarks, high-contrast dithering and upright portrait orientation.
- The source image is the visual authority. The SVG is a vector reconstruction, not a claim of medically validated anatomy or literal pixel-perfect segmentation.

## Staged reconstruction

1. **Foreground isolation:** identify the saturated heart region and reject the pale sticker/background.
2. **Silhouette trace:** preserve the stepped pixel contour and the superior vessel projections, side pulmonary-vessel shape and inferior apex.
3. **Value-region reconstruction:** retain dark contour, mid-tone body, light highlights and vessel contrast as separate editable SVG groups.
4. **Palette transform:** map cyan to light crimson/pink-red; map magenta to saturated red; preserve near-black outlines.
5. **Black field:** replace the original white canvas with pure black and a restrained near-black central vignette.
6. **Pixel finish:** overlay a low-opacity 6 px pixel grid; avoid blur that erases the reference's pixel character.
7. **Frame composition:** center the upright heart in a square 447-unit viewBox with no labels or UI.

## Motion specification

- **Turntable:** one complete 360° revolution around the heart's vertical axis per 4-second loop.
- **Frame clock:** 120 discrete frame states per loop, 30 FPS (33.333 ms/frame).
- **2D-to-3D illusion:** perspective container plus horizontal cosine foreshortening, mirrored back-half projection, subtle depth tilt and shadow. The artwork remains a 2D vector layer; this is not a true 3D mesh.
- **Heartbeat:** 4 contractions per second, independent of turntable frame index (240 beats per minute); restrained scale pulse, with no anatomical tearing or cavity opening.
- **Orientation:** portrait/upright at the front-facing frame; apex remains inferior. The projected heart narrows at side-on angles and returns to the front-facing view seamlessly.
- **Loop:** rotation phase is periodic over 120 frames. Heartbeat phase is periodic at 4 Hz; both clocks continue while the heart rotates.
- **Reduced motion:** honor the operating-system reduced-motion preference in the presentation layer.

## Runtime integration contract

The preview is standalone HTML/CSS/JS. It must not be represented as already connected to an Adrenaline production renderer. The SVG remains the canonical vector asset; the HTML is a preview harness. Integrate later through the approved S.S asset registry and NUGS engine contracts, preserving engine ownership and resource-budget rules. Do not invent runtime APIs.

## Validation gates

- [ ] Compare silhouette against the uploaded reference at native 447 × 447.
- [ ] Confirm every recognizable vessel projection and the inferior apex remain visible.
- [ ] Confirm black background and red-only heart palette.
- [ ] Inspect all 120 turntable frame states for jumps, accidental clipping and mirrored asymmetry.
- [ ] Measure 30 FPS frame scheduling on target devices; requestAnimationFrame is display-synchronized and may drop frames under load.
- [ ] Verify heartbeat remains 4 Hz while turntable runs at 30 FPS.
- [ ] Verify loop seam at frame 119 → frame 000.
- [ ] Validate SVG XML and HTML/JS syntax.
- [ ] Obtain visual acceptance before runtime integration.

## Implementation boundary

The source scan supports a 2D vector reconstruction. It does not contain hidden back-side anatomy, so the turntable's reverse hemisphere is a 2D illusion and must not be described as a complete anatomical 3D reconstruction. The current SVG includes a traced outer silhouette and editable vector shading layers; fine internal pixel clusters still require manual refinement for strict pixel-level matching.
