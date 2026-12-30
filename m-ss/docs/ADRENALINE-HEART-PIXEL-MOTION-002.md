# Adrenaline Engine — Pixel Heart Vector & Motion Pipeline

**Document ID:** MSS-ADRENALINE-HEART-PIXEL-MOTION-002  
**Source reference:** user-uploaded 447 × 447 RGB image (pixel-art heart sticker)  
**Canonical vector:** `assets/adrenaline-heart-pixel-red.svg`  
**Motion preview:** `m-ss/demos/adrenaline-heart-pixel-motion-002.html`  
**Product:** S.S / Adrenaline Engine  
**Status:** Vector asset updated; browser preview authored; visual QA and runtime integration pending.

## 1. Visual target and fidelity boundary

Reproduce the supplied pixel-art heart as editable SVG paths, remove the white sticker field and pale sticker border, use a pure-black/near-black background, and remap the turquoise/cyan source regions into a red-only tonal family. Preserve the reference's upright silhouette, pixelated contour, major vessel silhouettes, and internal color-block arrangement.

This is a 2D pixel-art reference. The deliverable is a vectorized 2D illustration with a faux-3D rotational cue, not a medically validated 3D anatomical reconstruction. The original source includes turquoise highlights; the red palette is an intentional art-direction remap rather than source-color fidelity.

## 2. Source scan record

- Source raster dimensions: **447 × 447 px**.
- Color space: RGB.
- Foreground isolation: HSV saturation/value segmentation, largest connected component selection, and a one-pixel morphological expansion to recover the dark pixel outline.
- Foreground bounding rectangle recorded from the scan: x=103..342, y=49..396.
- Color segmentation: seven color clusters; clusters ordered by luminance and mapped to a red palette.
- Vector representation: closed SVG path contours, organized by tonal layer; no embedded source raster is required in the SVG.
- Sticker white outline and light background are excluded from the artwork; the display background is black.

## 3. SVG layer contract

| Layer / ID | Responsibility |
|---|---|
| `heart-outline` | Reusable closed outer contour |
| `stage-1-silhouette` | Base silhouette and dark contour |
| `stage-2-color-regions` | Segmented tonal regions |
| `tone-1` … `tone-6` | Existing named red tonal paths |
| `stage-3-finish` | Edge finish and restrained red glow |
| `heart-orbit` | Shared animated heart group |

The current source asset contains the named scan groups and tonal paths. Preserve IDs when refining paths so downstream selectors and tooling remain stable.

## 4. Color direction

Dark-to-light red palette:
- `#19000a`
- `#3b0015`
- `#700020`
- `#a90035`
- `#dc174d`
- `#f34b78`
- `#ff9ab0`

Use black at the canvas perimeter. Keep highlights within red/pink-red; do not reintroduce cyan or the original white sticker border.

## 5. Motion and compositing specification

### 5.1 Upright pulse
- Keep the long axis of the heart vertical throughout the loop.
- Pulse uses discrete stepped scale changes to retain the pixel-art aesthetic.
- Target pulse cadence: **4 pulses per second (4 Hz)**, one 250 ms cycle.
- Keep the pulse subtle: approximately 1.035 peak scale with a brief contraction phase.
- Pulse is applied to the heart artwork, not to the black canvas.

### 5.2 Faux-3D horizontal orbit
- Rotate around the vertical axis (Y axis in the presentation stage), not around the heart's long axis.
- Use perspective and horizontal foreshortening to imply depth.
- Target presentation refresh: **30 FPS** where the browser/display supports it. CSS animation is time-based and does not guarantee a physical 30 FPS on every device.
- The SVG is a single 2D view. A true multi-view orbit requires additional authored views or layered parallax assets; the current rotation is a 2D faux-3D approximation and may show a thin silhouette at oblique angles.
- Keep the loop seamless and the canvas/background fixed.

### 5.3 Layered editorial sequence
1. Base upright frame: silhouette and color regions visible.
2. Pulse frames: stepped scale poses sampled at 4 Hz.
3. Orbit poses: horizontal Y-rotation keyframes with progressive foreshortening.
4. Composite: pulse remains active while orbit runs continuously.
5. QA: inspect upright, left-oblique, frontal, and right-oblique poses for clipping and unwanted mirror artifacts.

## 6. Production stages and acceptance gates

1. **Reference lock:** preserve the uploaded image as the sole shape/color-layout reference; record its dimensions and orientation.
2. **Foreground isolation:** remove sticker/background pixels without clipping heart pixels.
3. **Silhouette trace:** create one closed reusable outer path and compare the upright contour at native size.
4. **Color segmentation:** quantize foreground into tonal regions; preserve recognizable pixel clusters and red-map each region.
5. **SVG structure:** keep each scan stage and tone in named editable groups.
6. **Pulse animation:** apply a 250 ms stepped pulse loop without moving the canvas.
7. **Orbit composition:** add a smooth 30 FPS-targeted Y-axis faux-3D orbit with stable vertical orientation.
8. **HTML preview:** render the SVG against black in a centered square stage.
9. **Visual QA:** compare at 447 × 447 and enlarged scale; inspect vessel branches, edge pixels, silhouette gaps, loop seam, and clipping.
10. **Adrenaline integration:** only after QA, bind the asset to the engine's documented asset/frame contract. Do not invent a runtime API or claim integration before an actual runtime test.

## 7. Known limitations and next validation

- Vectorization is contour-based and cluster-quantized; tiny pixel islands may be merged or simplified.
- The seven-cluster source segmentation is remapped into a red family; original turquoise is not preserved.
- The 2D orbit does not generate genuine hidden-side anatomy. Side views are foreshortened projections of the same artwork.
- Browser scheduling, refresh rate, and device load determine actual rendered FPS; 30 FPS is a target, not a hard guarantee.
- The 4 Hz pulse is intentionally fast because the requested cadence is 4 pulses per second; validate whether this is the desired visual tempo before production use.
- Pending: native-size pixel comparison, path cleanup, loop QA, browser/device performance, and engine integration acceptance.

## 8. File map

- Vector asset: `assets/adrenaline-heart-pixel-red.svg`
- HTML motion preview: `m-ss/demos/adrenaline-heart-pixel-motion-002.html`
- This strategy document: `m-ss/docs/ADRENALINE-HEART-PIXEL-MOTION-002.md`


## 9. Canonical runtime profile and debug correction

The canonical engine-facing configuration is now `m-ss/engine/adrenaline/pixel-heart-profile.xml`; its consolidated implementation notes are in `m-ss/docs/ADRENALINE-PIXEL-HEART-RUNTIME-001.md`. The canonical preview is `m-ss/demos/adrenaline-heart-pixel-motion-002.html`.

The preview now uses a full 360-degree Y-axis orbit over 12 seconds with 360 stepped samples (30 samples/second target). The former -18° to +18° oscillation has been superseded. The SVG group nesting was corrected after the malformed closing tags were identified. The asset path from `m-ss/demos/` is `../../assets/adrenaline-heart-pixel-red.svg`. The pulse remains 4 Hz (250 ms) and is applied inside the SVG; orbit remains an independent HTML transform.
