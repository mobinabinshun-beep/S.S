# Adrenaline Engine — Pixel Heart Vector Trace & 120-Frame Motion Plan

**Document ID:** MSS-ADRENALINE-HEART-PIXEL-ANIM-120-001  
**Reference:** user-provided 447 × 447 RGB pixel-art heart  
**Primary asset:** `assets/adrenaline-heart-pixel-red.svg`  
**Viewer:** `assets/adrenaline-heart-viewer.html`  
**Status:** SVG vector candidate updated; visual QA and engine integration pending.

## Visual target

- Preserve the upright pixel-art heart silhouette and its recognizable internal pixel regions.
- Remove the pale background and white sticker contour; use pure black.
- Remap the source cyan/turquoise and magenta tones into a red/crimson/pink-red palette while retaining six luminance levels.
- Keep the upright heart as the neutral pose. The heart remains the sole subject, with no labels, controls, watermarks, or surrounding props.

## Scan and vectorization stages

1. **Input lock:** source raster dimensions recorded as 447 × 447 RGB.
2. **Foreground isolation:** segment saturated foreground pixels from the low-saturation pale background and sticker border; retain the main connected heart region.
3. **Color segmentation:** quantize the foreground into six luminance-ordered color regions.
4. **Palette remap:** map the six regions, dark to light, to `#25000b`, `#570018`, `#970026`, `#d20b42`, `#f02b66`, `#ff7897`. Cyan source regions are remapped into the red family.
5. **Vector paths:** preserve one reusable closed silhouette path and six editable color paths named `tone-1` through `tone-6`.
6. **Finish:** retain a restrained dark edge and red glow on a black field.
7. **Visual QA:** compare contour, large-vessel profile, pixel islands, and color boundaries against the uploaded reference at native and enlarged size; manually repair merged or missing islands where necessary.

## Animation specification

### Upright pulse
- Neutral/rest pose is vertically upright.
- Pulse cadence: 4 cycles per second (4 Hz), authored independently from the orbit.
- Pulse envelope uses a restrained expansion/recoil sequence to avoid a single abrupt scale jump.
- `prefers-reduced-motion: reduce` disables both motion tracks.

### Horizontal-axis orbit illusion
- One full apparent turn per 4-second loop.
- The apparent turn uses CSS `rotateY`, horizontal scale, and slight skew.
- Orbit timing is quantized to 120 steps across 4 seconds: 30 samples/second.
- Heartbeat continues at 4 Hz during the orbit: 16 pulse cycles per complete orbit.

### Important rendering boundary
The current asset is a 2D vector plane. CSS rotation and scale create a pseudo-3D flip/orbit illusion; they cannot reveal unseen rear anatomy or provide genuine side/back views. A convincing all-angle turn requires 120 separately authored and reviewed frame drawings, layered multi-view artwork, or a true 3D model. The current 120-step CSS timing is not a claim that 120 unique anatomical drawings exist.

## File and ID contract

- `assets/adrenaline-heart-pixel-red.svg`: self-contained SVG paths and animation.
- `assets/adrenaline-heart-viewer.html`: minimal responsive black viewer.
- Stage IDs: `stage-1-silhouette`, `stage-2-color-regions`, `stage-3-finish`.
- Color path IDs: `tone-1` … `tone-6`.
- Motion IDs: `motion-orbit`, `motion-pulse`.
- Canvas: `viewBox="0 0 447 447"`.

## Staged route to the Adrenaline heart frame

1. Lock the silhouette and compare it with the supplied reference.
2. Refine individual pixel islands and split large-vessel, myocardium, and highlight/shadow paths into named groups without changing the source contour.
3. Produce a reviewed 120-frame pose sheet if actual perspective changes and visible side/rear surfaces are required.
4. Tune the 4 Hz pulse independently of the 30 FPS orbit; ensure no clipping at the silhouette edges.
5. Mount the SVG viewer in the existing Adrenaline Engine heart frame only after confirming the engine's actual frame contract; do not invent runtime APIs.
6. Run browser/device acceptance for black background, red palette, upright rest pose, seamless 4-second loop, 120 timing steps, 4 Hz pulse, and reduced-motion behavior.

## Validation checklist

- [x] Source dimensions confirmed (447 × 447 RGB).
- [x] Existing vector silhouette and six editable color regions retained.
- [x] Pale field and white sticker edge excluded from the vector artwork.
- [x] Red-family palette on black background.
- [x] 120-step orbit timing at 30 samples/second.
- [x] Independent 4 Hz pulse animation.
- [x] Minimal HTML viewer.
- [ ] Manual visual QA against the uploaded image, including small pixel islands.
- [ ] 120 unique perspective drawings / true multi-view frames.
- [ ] Adrenaline Engine frame integration and runtime acceptance.

## Fidelity statement

This asset is a stylized vector reconstruction of the supplied raster reference. It is not a pixel-perfect guarantee, a medically validated anatomical model, or a true 3D rotating heart. The current orbit is a 2D pseudo-3D effect; those limits remain explicit until the relevant geometry and frame set are built and tested.
