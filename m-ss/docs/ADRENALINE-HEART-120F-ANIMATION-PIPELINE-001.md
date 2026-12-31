# NUGS / S.S — Adrenaline Heart 120-Frame Animation Pipeline

**Document ID:** MSS-ADRENALINE-HEART-120F-PIPELINE-001  
**Canonical vector:** `assets/adrenaline-heart-pixel-red.svg`  
**Preview:** `assets/adrenaline-heart-120f.html`  
**Trace specification:** `m-ss/docs/ADRENALINE-HEART-PIXEL-TRACE-001.md`  
**Status:** Implementation specification committed; browser visual QA remains pending.

## A. Visual target

Use the uploaded 447 × 447 pixel-art heart as the only visual reference for this asset. Preserve its distinctive pixelated anatomy: upright great vessels, broad upper region, asymmetrical ventricular mass, visible surface vessel/marking detail and pointed inferior apex. Remove the pale background and white sticker contour. Render the heart in a crimson/red tonal family against pure black.

The target is a stylized semi-realistic 2D illustration with a pseudo-3D motion illusion. Do not smooth away the source's pixel character. Do not claim that a flat image provides unseen posterior anatomy.

## B. Coordinate and frame model

- Canvas: 447 × 447 SVG viewBox.
- Pivot: (223.5, 223.5), with the long axis vertical.
- Superior direction: toward the top of the canvas.
- Inferior apex: toward the bottom of the canvas.
- Turntable duration: 4.000 seconds.
- Orientation sample count: 120.
- Target cadence: 30 frames per second.
- Sample index: (i = 0, 1, …, 119).
- Normalized turn phase: (u = i / 120).
- Yaw angle: (	heta_i = 2pi u).
- Apparent horizontal width: proportional to (|cos(	heta_i)|), with a small nonzero thickness floor.
- Back-facing projection: mirror the 2D artwork when (cos(	heta_i) < 0).
- Keep the vertical dimension and apex direction stable; rotation is around the vertical axis, not an end-over-end flip.

The cosine-width transform is a 2D turntable trick. It is not a substitute for a mesh or a real posterior view.

## C. Heartbeat model

The beat is an independent oscillator at 4 cycles per second:

`beat(t) = max(0, sin(2π × 4 × t))`

Use a smooth contraction envelope (for example, a high-power positive sine or a short eased attack/relax curve). Apply a small scale change around the heart's center, slight vertical compression/translation, and restrained red glow modulation. Avoid large cartoon-like expansion.

For a four-second turntable:
- Turntable frames: 120.
- Heartbeat cycles: 16.
- Beat period: 250 ms.
- Beat clock must not be phase-locked to the yaw clock.
- Under dropped frames, derive both phases from elapsed time rather than incrementing phase by one per rendered frame.

## D. Five presentation presets

All presets share one vector asset and one animation loop. They alter visual intensity only.

| Query | Preset | Pulse multiplier | Yaw emphasis | Glow |
|---|---|---:|---:|---:|
| `?mode=0` | Idle | 0.82 | 1.00 | 0.65 |
| `?mode=1` | Calm | 0.62 | 0.88 | 0.48 |
| `?mode=2` | Alert | 1.00 | 1.08 | 0.78 |
| `?mode=3` | Stress | 1.22 | 1.16 | 0.95 |
| `?mode=4` | Peak | 1.42 | 1.22 | 1.00 |

These are game-engine art-direction presets, not real-world pulse rates, medical advice, or physiological predictions.

## E. SVG / HTML responsibilities

### SVG
- Owns the vector paths, red palette, black scene background and animation transforms.
- Keeps named groups for turntable, pulse and pixel-art heart.
- Renders crisp pixel edges.
- Exposes mode selection through the `mode` query parameter.
- Contains no labels or explanatory overlays.

### HTML
- Provides a black full-viewport stage.
- Centers the SVG without cropping its square canvas.
- Passes the mode query parameter to the SVG.
- Does not add controls, labels, cards or background decoration over the artwork.

## F. Five-stage production sequence

1. **Scan:** inspect source dimensions, crop bounds, palette and silhouette.
2. **Trace:** convert silhouette and internal color blocks to editable vector paths.
3. **Shade:** remap source colors to crimson, scarlet, ruby, burgundy and oxblood while preserving contrast.
4. **Animate:** implement 120 turntable samples at 30 FPS and a separate 4 Hz heartbeat.
5. **Integrate:** load the single SVG through HTML and route the Adrenaline mode state to the shared animation preset.

## G. Validation gates

| Gate | Acceptance criterion | Status |
|---|---|---|
| Source | 447 × 447 RGB reference is the trace basis | Complete |
| Silhouette | Upright heart and vessel profile remain recognizable | Visual review pending |
| Pixel style | Hard pixel boundaries remain visible | Visual review pending |
| Palette | Red heart on #000000 background | Implemented |
| Turntable | 120 orientation samples in a four-second loop | Implemented in SVG runtime |
| Cadence | 30 FPS target | Runtime profiling pending |
| Pulse | 4 Hz independent beat clock | Implemented in SVG runtime |
| Modes | Five query-selectable visual presets | Implemented in SVG runtime |
| Rear view | Clearly treated as mirrored 2D projection | Documented |
| Browser QA | Native screenshot comparison and long-run seam test | Pending |
| Engine QA | Frame pacing and mode-state integration | Pending |

## H. Known limits and production boundary

A 2D vector projection cannot reveal actual depth, hidden vessel geometry, or the true posterior anatomy. The uploaded illustration itself is stylized pixel art. This pipeline aims at a close graphic match to that image, not 100% medical/anatomical fidelity. A GLB/GLTF asset is only justified if the product later requires real volumetric geometry and true arbitrary-angle views.

No 3D dependency is required for the current 2D pseudo-3D target.
