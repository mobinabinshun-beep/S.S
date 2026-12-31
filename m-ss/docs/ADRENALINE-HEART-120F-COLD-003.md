# MSS Adrenaline Heart — 120F Cold Engineering Addendum

- **Document ID:** MSS-ADRENALINE-HEART-120F-COLD-003
- **Product lineage:** M-S.S (separate from childhood S.S)
- **State:** COLD / DOCUMENTED / NOT CONNECTED TO THE S.S PHYSIOLOGY RUNTIME
- **Reference raster:** 447 × 447 RGB, supplied in the project conversation
- **Canonical vector candidate:** `assets/adrenaline-heart-pixel-red.svg`
- **Companion frame candidate:** `assets/adrenaline-heart-pixel-120f.svg`
- **Machine-readable contract:** `docs/ADRENALINE-HEART-120F-COLD-003.xml`

## 1. Non-negotiable visual target

One upright, intact pixel-art heart on pure black. Preserve the source silhouette, vessel-tip positions, asymmetry, stepped contour and internal pixel clusters. Recolor the source into a red/crimson/pink-red palette as the requested art direction. Remove the pale source field and sticker keyline. No labels, captions, controls, extra props, cutaway, exposed chambers or diagram overlays.

This is a stylized illustration, not a clinical anatomical model. The source is a pixel-art reference; the separate external-anatomy SVG candidate is not to be substituted for this pixel-heart lineage.

## 2. Frame and timing contract

- Master loop: 4.000 seconds.
- Presentation target: 30 frames/second.
- Master timeline: 120 logical frames, indexed 0–119.
- Yaw: one 360-degree revolution per master loop; 3 degrees per logical frame.
- Heartbeat: 4 Hz, period 250 ms; exactly 16 pulse cycles per four-second master loop.
- Rotation and pulse are independent channels. Never derive beat phase from yaw angle.
- The phrase “4 SPS” means four pulse cycles per second (4 Hz), not four video frames per second.
- The 120 samples are transform states of a 2D illustration, not 120 individually painted anatomical views. Browser refresh and scheduling determine delivered display frames; 30 FPS is a target, not a hard real-time guarantee.

For logical frame `f`:
`t = f / 30`, `yaw = 2π × t / 4`, `pulsePhase = fract(t × 4)`.
Use elapsed-time phase for the heartbeat so dropped display frames do not accumulate timing drift.

## 3. Five authored visual presets

The currently committed `adrenaline-heart-pixel-red.svg` uses numeric query parameter `?mode=0..4`:

| Index | Existing code name | Intended presentation |
|---:|---|---|
| 0 | idle | neutral baseline |
| 1 | alert | mild activation |
| 2 | calm | reduced visual amplitude |
| 3 | stress | elevated visual amplitude |
| 4 | peak | maximum authored visual amplitude |

These are presentation presets only. They are not BPM outputs, medical heart-rate profiles, or physiology simulation. Keep the 4 Hz art loop constant unless a later approved spec explicitly changes the timing contract.

## 4. Layer contract

1. `stage`: pure black, static.
2. `ambient`: restrained red halo, static.
3. `turntable`: vertical-axis yaw / horizontal foreshortening.
4. `pulse`: independent scale and luminance envelope.
5. `heart-art`: editable silhouette and color-region vector paths.
6. `pixel-detail`: crisp pixel boundaries; no smoothing that erases source clusters.

Rotation is the outer transform; pulse is nested inside it. Keep the source heart's long axis vertical at every frame. Use a signed horizontal projection for front/back presentation and subtle parallax only. A mirrored rear projection is an intentional 2D illusion, not reconstructed posterior anatomy.

## 5. Single-clock / no-parallelism rule

The vector file is a cold standalone research asset. Its embedded preview script must not be mounted into the S.S childhood runtime and must not create a second physiology engine, RAF loop, timer, Canvas, renderer, or beat clock.

If this asset is later approved for M-S.S runtime use:
- reuse the existing M-S.S scene scheduler / single RAF;
- pass elapsed simulation time and selected visual mode into a presentation-only adapter;
- do not create a private RAF inside the adapter;
- keep pulse phase independent of orbit angle while deriving both from the same supplied monotonic simulation timestamp;
- pause or return a static pose under the existing hidden/paused/reduced-motion lifecycle.

Do not connect this M-S.S pixel-heart asset to S.S `StressEngine 1.3.0`, `#vitals-heart`, or the S.S anatomical-heart adapter. The childhood S.S runtime has a separate accepted asset boundary.

## 6. Vectorization and review sequence

1. Preserve the supplied 447 × 447 raster unchanged as the immutable reference.
2. Isolate the connected heart foreground; exclude pale background and white sticker contour.
3. Record exact foreground bounds and retain detached source clusters only after visual inspection.
4. Segment the source into editable luminance/color regions; remap hues to the approved red palette.
5. Trace the outer contour and vessel tips before refining interior shading.
6. Compare vector and source at native resolution with a 50% overlay and a nearest-neighbor 4× inspection.
7. Record a mismatch mask and correct boundary pixels; do not claim pixel-perfect identity before this gate passes.
8. Capture/inspect logical frames 0, 15, 30, 45, 60, 75, 90, 105 and the 119→0 seam; then sample all 120 states for continuity.
9. Count 16 pulse maxima across the four-second loop and verify phase continuity across the yaw seam.
10. Test all five presets, black background, upright pose, reduced motion, browser support and low-end device cost.
11. Keep 3D/GLB escalation deferred until the vector turntable fails the agreed visual acceptance criteria.

## 7. Current source audit and known blockers

- Existing pixel SVG metadata and script already describe a 120-state / 4-second turntable, 30 FPS target, 4 Hz pulse and five numeric presets.
- The asset builds tonal path regions from embedded compressed contour data using browser `DecompressionStream`; SVG scripting and that API must be supported for the dynamic path reconstruction to run.
- Scripted SVG behavior is not guaranteed when the file is loaded through an HTML `img` element. Validate the actual supported embedding mode (inline SVG or a same-origin document/object) before release.
- The current 2D yaw projection cannot show anatomically correct side or posterior anatomy.
- The reference raster was not re-scanned in this documentation operation. Existing committed vector paths are the working candidate; exact pixel correspondence remains UNVERIFIED.
- Browser/device visual QA, full 120-frame capture comparison, loop-seam review, reduced-motion verification and measured FPS/frame-time remain PENDING.
- No GLB/GLTF or WebGL asset is authorized by this addendum.

## 8. Acceptance record

| Gate | State |
|---|---|
| Existing vector candidate located and source-read | PASS |
| 447 × 447 reference dimensions recorded in existing lineage docs | PASS |
| 120 logical states / 4 s / 30 FPS target documented | PASS |
| 4 Hz / 16 pulses per master loop documented | PASS |
| Five preset identifiers documented from current SVG code | PASS |
| Separate M-S.S lineage and S.S runtime boundary documented | PASS |
| XML well-formedness | PENDING until commit read-back |
| Pixel overlay / pixel-perfect match | PENDING |
| Browser/device playback and frame pacing | PENDING |
| Single-clock runtime integration | NOT AUTHORIZED / COLD |
| Human visual acceptance | PENDING |

## 9. Change control

This addendum is a cold engineering record. It does not overwrite the current SVG, change game runtime code, or authorize integration. Any later asset change must record source blob SHA, resulting blob SHA, frame-capture evidence, browser/device results, and a rollback reference. All writes are sequential; no parallel renderer or parallel implementation path is permitted.
