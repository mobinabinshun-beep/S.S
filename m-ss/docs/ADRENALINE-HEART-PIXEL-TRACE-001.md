# Adrenaline Engine — Pixel Heart Vector Trace 003

**Document ID:** MSS-ADRENALINE-HEART-PIXEL-TRACE-003  
**Canonical asset:** `assets/adrenaline-heart-pixel-red.svg`  
**Runtime preview:** `assets/adrenaline-heart-120f.html`  
**Animation pipeline:** `m-ss/docs/ADRENALINE-HEART-120F-ANIMATION-PIPELINE-001.md`  
**Reference:** user-uploaded 447 × 447 RGB pixel-art heart.

## 1. Source scan

- Source canvas: 447 × 447 px, RGB.
- Heart foreground bounds used by the trace: approximately x=104..341, y=50..394.
- Background canvas and white sticker/keyline are excluded.
- The upright axis is preserved: great vessels remain superior and the apex remains inferior.
- The source illustration's cyan/mint and magenta/pink regions are translated into a red-family rendering for the engine: scarlet, crimson, ruby, burgundy, oxblood and near-black contour.
- Pixel edges are intentionally retained. This is not a smooth Bézier reinterpretation of the source.

## 2. Vector layer contract

The SVG is the canonical editable asset. The outer silhouette and internal pixel-color regions are stored as SVG path geometry. Rendering uses crisp edges to preserve the pixel-art grid.

| Layer / group | Responsibility |
|---|---|
| `heart-art` | Pixel-traced foreground geometry |
| `turntable` | Vertical-axis yaw projection and apparent depth |
| `pulse` | Independent contraction/relaxation transform |
| `heartGlow` | Restrained red edge illumination |
| scene rectangle | Solid #000000 background |

The sticker outline, pale source canvas, labels, annotations and external UI are not part of the heart artwork.

## 3. Motion contract

| Parameter | Required value |
|---|---|
| Orientation samples | 120 |
| Target playback | 30 FPS |
| Full yaw cycle | 4 seconds |
| Rotation axis | Vertical axis through the upright heart |
| Projection | Cosine-width foreshortening, slight tilt and mirrored rear-facing 2D projection |
| Heartbeat | 4 Hz (four beats per second) |
| Beat clock | Independent from yaw clock |
| Loop | Continuous, with no intentional pause |
| Upright constraint | Apex remains inferior in every frame |

At 30 FPS for four seconds, the turntable contains 120 orientation samples. A 4 Hz beat produces 16 contraction cycles during one four-second revolution. The 120 samples are animation states, not 120 separate anatomical reconstructions.

The rear-facing half is a 2D mirrored projection. It must not be described as a medically accurate posterior view or volumetric 3D anatomy.

## 4. Five Adrenaline presentation modes

The SVG accepts `?mode=N`; the HTML preview forwards the selected query value.

| Mode | Name | Visual intent |
|---:|---|---|
| 0 | Idle | Minimum pulse amplitude and restrained glow |
| 1 | Calm | Soft pulse and reduced yaw emphasis |
| 2 | Alert | Baseline pulse and turntable |
| 3 | Stress | Increased pulse amplitude and red glow |
| 4 | Peak | Maximum presentation intensity |

These are visual presentation presets only. They are not a clinical heart-rate model and must not be interpreted as measured physiology.

## 5. Staged production / integration

1. **Reference isolation:** retain the original 447 × 447 reference as the visual source; exclude the pale canvas and sticker keyline.
2. **Silhouette trace:** preserve the irregular vessel tips, broad superior base, asymmetrical ventricles and tapered inferior apex.
3. **Color-region trace:** map source color blocks into a red-only palette while preserving the source's pixel boundaries and internal contrast.
4. **SVG assembly:** keep editable path geometry and named groups; keep the black background separate from the heart artwork.
5. **Turntable projection:** sample 120 yaw states over four seconds; use cosine foreshortening for a 2D depth illusion.
6. **Heartbeat overlay:** run a separate 4 Hz pulse oscillator; do not derive beat phase from yaw.
7. **Mode selection:** route the five Adrenaline presets through the single animation implementation rather than duplicating five SVG assets.
8. **Runtime integration:** load the SVG through the minimal HTML preview, then connect the selected mode to the engine's state interface.
9. **Acceptance:** compare native-size screenshots against the uploaded reference and profile frame pacing on the target browser/device.

## 6. QA ledger

- [x] Uploaded source dimensions and color mode inspected (447 × 447 RGB).
- [x] Upright orientation and approximate foreground bounds recorded.
- [x] White canvas and sticker border excluded from the artwork specification.
- [x] Red palette and black background specified.
- [x] SVG asset metadata aligned to trace revision 003.
- [x] 120 orientation samples / 30 FPS / four-second revolution specified.
- [x] Independent 4 Hz heartbeat specified (16 beats per revolution).
- [x] Five presentation modes documented.
- [ ] Browser-rendered screenshot comparison against the uploaded source.
- [ ] Confirm 120 distinct turntable states in the target runtime.
- [ ] Confirm stable 30 FPS pacing on target hardware.
- [ ] Confirm heartbeat remains 4 Hz under tab throttling and frame drops.
- [ ] Visual acceptance sign-off before production release.

## 7. Fidelity boundary

The reference is pixel-art illustration, not a photographic or medically validated anatomical source. The deliverable targets the supplied image's visible silhouette, pixel language, color-region arrangement and upright composition. It does not establish 100% anatomical accuracy, a true 3D rear surface, or clinically meaningful physiology.
