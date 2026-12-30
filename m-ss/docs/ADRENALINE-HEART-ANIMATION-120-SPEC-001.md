# Adrenaline Heart — Pixel Reference, Vector Pipeline & 120-Frame Motion Contract

**Document ID:** MSS-ADRENALINE-HEART-ANIM-120-001  
**Reference:** user-uploaded 447 × 447 pixel-art heart, white sticker/background excluded  
**Canonical artwork:** `assets/adrenaline-heart-pixel-red.svg`  
**Animated SVG:** `assets/adrenaline-heart-rotation-120.svg`  
**Browser proof:** `demos/adrenaline-heart-120f.html`  
**Status:** animation prototype committed; exact pixel-perfect vector acceptance and runtime integration remain pending.

## 1. Visual target and invariants

- Preserve the source heart's upright portrait orientation, recognizable pixel contour, aortic branches, large vessels, chamber masses and internal pixel shading.
- Replace the light source background and sticker border with absolute black (`#000000`).
- Restrict the heart artwork to a red/crimson/pink-red palette. Cyan source pixels are remapped to luminance-matched red highlights; dark pixel ink remains near-black.
- Keep the heart as the only visible subject. No labels, controls, typography, extra organs, instruments or decorative scene elements.
- The result is a stylized semi-realistic pixel illustration. It is not a clinically validated anatomical reconstruction or a true 3D model.

## 2. Vector asset contract

The canonical artwork remains an SVG path asset, not a PNG embedded in SVG. Its named groups and paths must remain editable. The current trace is a stylized contour/color-region reconstruction; it is not yet certified as a mathematically exact per-source-pixel trace.

Required refinement sequence:
1. Lock source dimensions at 447 × 447 and preserve the source aspect ratio.
2. Segment the heart from the pale background and white sticker border. Use the dominant connected saturated component as the initial foreground mask; inspect the dark outline separately so it is not lost.
3. Trace the external silhouette first. Preserve the original stepped pixel contour; do not smooth it into a generic anatomical heart icon.
4. Quantize the internal color regions by source luminance and local color boundaries. Map cyan/turquoise regions to equivalent red luminance bands while retaining black pixel-art outlines.
5. Store each region as a closed SVG path with stable IDs. Keep silhouette, color regions, pixel ink, and finishing effects in independent groups.
6. Compare the SVG rendered at 447 × 447 against the uploaded source after background/border removal and red-palette remapping. Record intersection-over-union, contour deviation, and per-pixel mismatch; do not label the result 100% exact unless the measured acceptance thresholds pass.
7. Manually inspect a 4× nearest-neighbour enlargement to catch missing single-pixel clusters, merged highlights and broken outline segments.

## 3. Animation timing contract

| Parameter | Required value |
|---|---:|
| Rotation presentation | Horizontal turn around the heart's vertical axis |
| Rotation frame rate | 30 FPS |
| Rotation frame count | 120 discrete poses |
| Rotation loop duration | 4.0 seconds |
| Heartbeat frequency | 4 beats/second (4 Hz) |
| Heartbeat period | 250 ms |
| Background | Pure black |
| Default pose | Upright, front-facing |

The 120 angular poses are sampled uniformly across one 360-degree turn. At 30 FPS, the loop lasts four seconds. Heartbeat timing is independent of the angular frame index: four pulses occur per second, giving sixteen beats during one complete four-second turn. Do not couple the pulse to every fourth rotation frame; doing so creates a false beat rate.

## 4. Faux-3D 2D rotation method

The heart artwork remains a 2D vector layer. Depth is suggested by a vertical-axis turn:
- `cos(angle)` controls horizontal foreshortening.
- `sin(angle)` introduces a small shear to suggest perspective.
- A small minimum projected width avoids a zero-width disappearance at the profile angle.
- The sign of the cosine mirrors the 2D artwork on the far half-turn.
- Rotation remains centered on the heart's visual center; the apex stays inferior and the heart remains upright.
- The 120th pose wraps directly to pose 0. No easing pause is inserted at the loop boundary.

This technique is a 2D projection illusion. It cannot reveal true unseen side/back anatomy; a genuine 3D turn requires separately authored side and posterior views or a 3D model.

## 5. Heartbeat envelope

Use a short, restrained contraction followed by a longer relaxation:
- Beat phase advances continuously at 4 Hz.
- A narrow smooth pulse envelope scales the heart around its center.
- Default pulse amplitude is deliberately small to protect the pixel contour.
- Red glow may intensify briefly during contraction but must not wash out the pixel regions.
- No bouncing, translation, rotation wobble, or exaggerated deformation is permitted.

## 6. Five Adrenaline presentation profiles

The same vector source and timing contract are reused across five profiles. Profiles may adjust pulse amplitude and glow only; they must not change the reference silhouette or break timing.

| Profile key | Intended presentation | Pulse amplitude |
|---|---|---:|
| `idle` | subdued baseline | 3.5% |
| `focus` | attentive | 4.5% |
| `elevated` | elevated visual intensity | 5.5% |
| `peak` | strongest permitted visual pulse | 6.5% |
| `recovery` | settling presentation | 4.0% |

These are visual presets, not physiological measurements or medical interpretations. The default is `idle`; a profile can be selected with the `mode` query parameter in the browser demo.

## 7. Layer stack

1. `background`: pure black, fixed.
2. `rotation-stage`: 120 discrete angular poses, centered.
3. `heart-art`: linked canonical vector artwork.
4. `heartbeat-stage`: independent 4 Hz scale envelope.
5. `finish`: restrained red edge glow, never a replacement for the source pixel detail.

The animation SVG references the canonical artwork as a sibling SVG file. Keep both files together under `assets/`; do not rename one without updating the relative reference.

## 8. Runtime and performance requirements

- Target 30 animation updates per second; use a monotonic high-resolution clock so timing does not drift.
- Compute angular frame as `floor(elapsedSeconds × 30) mod 120`.
- Compute heartbeat from elapsed time independently as `(elapsedSeconds × 4) mod 1`.
- Pause visual work while the document is hidden and resume without a jump.
- Avoid allocating new SVG nodes per frame; update transforms on existing groups.
- Preserve crisp pixel edges. Avoid blur on the artwork itself; glow must be a separate low-opacity effect.
- The browser demo is a proof of concept, not proof of integration into the Adrenaline runtime or stress modes.

## 9. Acceptance gates

- [ ] Source-to-vector silhouette match reviewed at native size and 4× nearest-neighbour scale.
- [ ] All important pixel clusters and black outlines retained.
- [ ] White sticker border and pale background absent.
- [ ] Heart palette contains only red-family colors plus near-black ink.
- [ ] Upright front pose matches source orientation.
- [ ] Rotation produces 120 discrete poses at 30 FPS with a seamless 4-second loop.
- [ ] Heartbeat is exactly 4 Hz and independent of rotation.
- [ ] All five profiles preserve the same geometry and timing.
- [ ] Browser tests cover hidden-tab pause/resume, loop boundary, and asset loading.
- [ ] Adrenaline runtime integration and device performance acceptance completed separately.

## 10. Implementation boundary

Committed assets in this revision provide a vector-art reference, an animated SVG wrapper, and a browser animation proof. They do not claim a 100% pixel-identical trace, 3D reconstruction, medical accuracy, or production integration. The next engineering gate is quantitative source-image comparison and correction of the underlying path regions before engine adoption.
