# Adrenaline Heart — Pixel Vector and Motion Strategy

**Asset ID:** NUGS.SS.ADRENALINE.HEART.PIXEL.120F.001  
**Status:** SVG prototype committed; visual review required before production lock.  
**Source:** user-supplied 447 × 447 pixel-art reference in the project conversation.

## 1. Visual target

- Black, uninterrupted stage.
- One upright, intact external heart as the only focal object.
- Pixel-art silhouette, block-shaped highlights, magenta/crimson myocardium, red-pink great vessels and coronary details.
- Preserve the source image's recognizable outline and vessel arrangement. Do not introduce labels, callouts, UI or anatomical cutaway.
- This is a stylized semi-realistic external heart illustration, not a medically validated anatomical plate.

## 2. SVG layer contract

| Layer | SVG ID | Responsibility |
|---|---|---|
| Rotation parent | `orbit-stage` | Horizontal Y-axis pseudo-3D turn |
| Pulse child | `pulse-stage` | Independent systolic/diastolic scale loop |
| Heart artwork | `heart-vector` | Silhouette, vessels, chambers, coronary paths and pixel shading |
| Surface texture | `pixelGrid` | Restrained pixel-grid finish |
| Light | `glow` | Red-pink edge bloom; must not obscure pixel boundaries |

Keep the heart upright in the source coordinate system. Rotation and pulse must remain separate nested transforms so neither animation resets the other.

## 3. Timing and frame arithmetic

- Rotation/display cadence: **30 FPS**.
- Master duration: **4 seconds**.
- Master frame count: **120 frames** (4 s × 30 FPS).
- Rotation: 120 discrete angular steps over one 4-second revolution, equivalent to 30 angular states per second.
- Pulse: **4 beats per second**, one pulse every 250 ms.
- The pulse runs independently of the rotation. At 30 FPS, each 250 ms beat spans 7.5 display frames; the pulse is therefore not a separate 4 FPS video stream.
- Infinite loop; reduced-motion preference disables both animations.

The 120-frame term describes the 4-second 30-FPS master timeline. It is not 120 unique hand-drawn anatomical views.

## 4. Five Adrenaline modes

The current SVG exposes five mode values on the root `data-mode` attribute. Mode selection changes pulse amplitude; timing remains 4 Hz so the baseline timing contract is not silently altered.

| Mode | data-mode | Peak scale |
|---|---|---:|
| Baseline | `baseline` | 1.035 |
| Alert | `alert` | 1.045 |
| Stress | `stress` | 1.055 |
| Surge | `surge` | 1.070 |
| Critical | `critical` | 1.085 |

HTML preview accepts `?mode=baseline`, `?mode=alert`, `?mode=stress`, `?mode=surge`, or `?mode=critical`.

## 5. Production stages

1. **Reference lock:** retain the uploaded image as the visual source; record crop, silhouette and key vessel landmarks.
2. **Silhouette trace:** establish one clean upright outer contour; keep the sticker border and white source background out of the asset.
3. **Pixel palette:** consolidate to a controlled crimson/magenta/pink palette; preserve dark pixel outlines and highlight clusters.
4. **Anatomical grouping:** separate great vessels, atrial regions, ventricular mass, coronary arteries and surface highlights into named groups without opening or dissecting the organ.
5. **Animation rig:** nest rotation outside pulse; never animate the artwork paths directly.
6. **Perspective frames:** tune the Y-axis compression and add separately authored narrow/edge-on views if the pseudo-3D turn exposes empty space.
7. **Mode calibration:** tune the five pulse amplitudes against the same 4 Hz clock.
8. **Validation:** test SVG parsing, HTML object loading, loop seam, upright orientation, black stage, pixel readability and reduced-motion behavior.
9. **Production lock:** compare all 120 timeline samples against the reference-derived silhouette and approve only after visual review.

## 6. Known constraints / next technical gate

- Current turn is a 2D vector prototype using CSS perspective rotation. It does not contain a true volumetric mesh, back-side anatomy or physically correct lighting.
- A flat vector can become edge-on and appear thin; production-quality 360-degree rotation requires layered side profiles or a separately authored sprite/mesh sequence.
- CSS `steps(120,end)` provides a stepped 120-state revolution over four seconds. Actual display cadence remains browser/display dependent.
- SVG path geometry is an authored reconstruction of the reference, not a mathematically exact pixel-for-pixel segmentation. Keep the original source image available for future trace refinement.
- Do not claim 100% anatomical or pixel-level correspondence until a frame-by-frame visual comparison has been completed.

## 7. Files

- `assets/adrenaline-heart-pixel-red.svg` — current SVG prototype.
- `demos/adrenaline-heart-preview.html` — minimal black-stage HTML preview with mode query parameter.
- This document — motion, visual and validation contract.
