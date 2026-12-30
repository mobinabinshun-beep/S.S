# Adrenaline Engine — Pixel Heart Reconstruction & 120-Frame Motion Strategy

**Document ID:** MSS-ADRENALINE-HEART-REFERENCE-120F-001  
**Revision:** 3.1.0  
**Source:** User-uploaded 447 × 447 RGB pixel-art heart  
**Canonical vector:** `assets/adrenaline-heart-pixel-red.svg`  
**Standalone preview:** `assets/adrenaline-heart-120f.html`  
**Manifest:** `m-ss/docs/ADRENALINE-HEART-ASSET-MANIFEST-001.xml`  
**Status:** Vector reconstruction and browser animation candidate; visual pixel-difference acceptance and runtime integration remain pending.

## 1. Reference scan record

- Raster canvas: 447 × 447 px, RGB.
- Approximate saturated heart bounds: x=104–341, y=50–395.
- Excluded source elements: pale background and white sticker/keyline.
- Retained visual traits: upright anatomical-heart illustration, stepped pixel silhouette, near-black contour, magenta/crimson tissue, turquoise highlight regions, pixel dithering, superior vessel projections and inferior apex.
- Target art direction: pure black field; red/crimson/pink-red heart only. Cyan source regions are mapped to luminance-matched red/pink highlights.
- No claim of literal 100% pixel identity: the SVG is an editable vector reconstruction. The uploaded raster remains the visual authority for pixel-difference review.

## 2. Layer and path architecture

The canonical SVG keeps the following independent vector groups for revision and animation:

1. `great-vessels` — aortic/pulmonary outflow silhouettes and superior branches.
2. `atria` — upper chamber surface regions.
3. `ventricles` — major anterior myocardial masses and apical form.
4. `coronaries` — branching surface-vessel strokes.
5. `veins` — restrained venous accents.
6. `surface-pixels` — clipped tonal patches, dither and pixel-grid treatment.
7. `edge-highlights` — stepped highlights that preserve the source's pixel language.
8. `heart` — master silhouette and visual assembly.

All detail remains within the reusable heart silhouette clip. Keep the sticker outline and light source background excluded.

## 3. Visual reconstruction stages

### Stage A — source isolation
Use the original 447 × 447 image. Isolate the saturated connected heart mass; reject pale background and sticker keyline. Retain source coordinates as the canonical 447-unit viewBox.

### Stage B — silhouette trace
Trace the stepped perimeter, superior vessel branches, rightward vessel projection and inferior apex as closed SVG paths. Preserve the upright portrait orientation and source asymmetry.

### Stage C — color-region mapping
Separate dark contour, crimson base, magenta mid-tones, bright pink highlights and turquoise highlight areas. Map the turquoise regions to pale red/pink values without moving their source positions. Keep color layers independently editable.

### Stage D — depth and pixel finish
Composite directional gradients, edge shadows, highlight planes, clipped pixel patches and a low-opacity grid. Avoid blur or bloom strong enough to erase the stepped pixel contour. Keep the black field visually quiet.

### Stage E — motion rig
Nest the pulse group inside the turntable group. The heart remains upright in its front-facing pose; the vertical Y-axis turntable produces horizontal foreshortening, mirrored projection and subtle perspective cues. No hidden-side anatomy is fabricated or represented as observed.

## 4. Timing contract

- Master loop: 4.000 seconds.
- Display rate: 30 FPS.
- Master loop frames: 120 (frame indices 0–119).
- Frame duration: 33.333… ms.
- Turntable: one 360° vertical-axis revolution per 4-second loop.
- Angular sampling: 30 orientations per second; 12° per displayed frame.
- Heartbeat: 4 Hz, 250 ms period, 16 contractions per 4-second master loop.
- Pulse and turntable are independent nested animation tracks.
- Five selectable pulse profiles: `baseline`, `stress`, `acute-stress`, `exertion`, `recovery`. Profiles vary contraction amplitude while retaining the authored 4 Hz pulse clock.
- The result is a 2D SVG pseudo-3D illusion, not a true 3D mesh, volumetric anatomical model or evidence-based reconstruction of the unseen posterior surface.

**Frame-rate clarification:** 120 is the number of displayed frames in the 4-second loop, not 120 FPS. 30 FPS × 4 seconds = 120 displayed frames. The 4 Hz heartbeat creates 16 pulse cycles during that same loop; it does not multiply the display rate.

## 5. Five engine presentation modes

| Mode | Intended visual behavior | Pulse clock |
|---|---|---:|
| baseline | restrained contraction | 4 Hz |
| stress | moderately stronger contraction | 4 Hz |
| acute-stress | strongest authored contraction | 4 Hz |
| exertion | strong contraction with distinct profile | 4 Hz |
| recovery | reduced contraction amplitude | 4 Hz |

These are visual animation presets only. They are not physiological simulation, diagnostic values or medically calibrated heart-rate profiles.

## 6. Validation plan

- [x] Record source dimensions and approximate foreground bounds.
- [x] Define black background and red-only target palette.
- [x] Preserve upright stepped silhouette and editable vector group architecture.
- [x] Define 120 frames over four seconds at 30 FPS.
- [x] Define one vertical-axis revolution per four-second loop.
- [x] Define independent 4 Hz pulse and five selectable visual modes.
- [ ] Render all 120 frames to a contact sheet and inspect silhouette stability.
- [ ] Compare front-facing frame against the uploaded raster at native 447 × 447 using a pixel-difference overlay.
- [ ] Confirm side-on foreshortening does not collapse to an unintended blank frame.
- [ ] Inspect frame 119 → frame 000 for a seamless orbit and pulse phase.
- [ ] Validate SVG as well-formed XML and HTML/JS in target browsers.
- [ ] Measure real display scheduling; CSS animation timing does not guarantee every device will sustain 30 FPS.
- [ ] Obtain visual acceptance before production runtime integration.

## 7. Integration boundary

The SVG is the canonical vector asset; the HTML file is a minimal standalone preview host. Runtime integration must follow the S.S asset registry and NUGS engine ownership/resource rules. No undocumented Adrenaline runtime API is assumed. Preserve source attribution and revision history. Do not overwrite the source raster.

## 8. Acceptance status

The supplied image has been used to guide the current silhouette and pixel-art style. Exact 100% matching is not asserted until a native-resolution pixel-difference review is completed. The turntable's rear hemisphere is a 2D visual approximation because the single front-facing reference contains no rear-view information.
