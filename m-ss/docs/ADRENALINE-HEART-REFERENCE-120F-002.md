# Adrenaline Engine — Reference-Locked 120-Frame Pixel Heart Strategy

**Document ID:** MSS-ADR-HEART-REFERENCE-120F-002  
**Canonical asset:** `assets/adrenaline-heart-pixel-red.svg`  
**Preview harness:** `docs/adrenaline-heart-preview.html`  
**Reference:** user-uploaded 447 × 447 RGB pixel-art heart.

## Objective and visual authority

Reconstruct the supplied image as an upright, intact external heart in a black scene. Preserve its stepped pixel silhouette, superior branching vessels, upper transverse vessel, broad upper myocardium, asymmetric ventricular mass, inferior tapered apex, near-black pixel contour, red/magenta tissue values and high-contrast internal vascular strokes. The source's cyan/turquoise regions are remapped to light pink-red so the runtime palette remains red-only. Remove the pale background and white sticker border.

The source is stylized pixel art, not a medically validated anatomical plate. It contains no observed reverse-side view; all rear-facing turntable states are a 2D pseudo-3D projection, not invented anatomy.

## Ordered production stages

1. **Reference lock:** retain the uploaded 447 × 447 image as the sole visual authority; do not substitute stock anatomy.
2. **Silhouette:** trace the outer stepped contour and vessel skyline as a closed editable path; keep the apex inferior and organ upright.
3. **Structural regions:** separate great vessels, atrial forms, ventricular masses, coronary paths, venous paths, highlights and pixel shading into named SVG groups.
4. **Palette normalization:** map all source hues into near-black, oxblood, crimson, scarlet, magenta-red and pale pink-red; no cyan, white sticker or light canvas.
5. **Pixel finish:** retain hard stepped edges and a restrained 6–8 px dither/grid. Avoid blur on the organ contour.
6. **Pulse rig:** independent 250 ms cycle (4 Hz) with a two-stage contraction and mode-specific amplitude; preserve the intact external silhouette.
7. **Turntable rig:** 4-second loop, 120 displayed states at 30 FPS, one complete 360° Y-axis revolution. Use stepped angular sampling, horizontal foreshortening, mirrored projection and changing shading to imply depth.
8. **Composite timing:** 30 orientation samples per second × 4 seconds = 120 displayed frames. The 4 Hz pulse contributes 16 contractions during the same four-second loop. This is not 120 FPS or 120 beats.
9. **Modes:** baseline, stress, acute-stress, exertion and recovery; all preserve the same 30 FPS turntable and 4 Hz pulse clock.
10. **Runtime boundary:** SVG is the canonical artwork; HTML is a preview harness only. Do not claim production Adrenaline integration until its approved interface is supplied.

## Motion contract

- Duration: 4.000 s; infinite loop.
- Display target: 30 FPS; 120 temporal frame slots; nominal 33.333 ms per slot.
- Rotation: 360° around vertical/Y axis per four-second loop.
- Pulse: 4 Hz; 250 ms period; 16 pulses per four-second loop.
- Pulse and turntable are independent periodic CSS animations.
- Upright reference pose: frame 000 and loop seam; apex remains inferior.
- Side profile: projection narrows near 90° and 270°; rear-facing half is a mirrored 2D projection.
- Accessibility: honor prefers-reduced-motion.

## Five visual profiles

| Mode | Pulse scale target | Intended visual profile |
|---|---:|---|
| baseline | 1.035 | normal engine idle |
| stress | 1.045 | elevated response |
| acute-stress | 1.055 | acute response |
| exertion | 1.065 | high exertion |
| recovery | 1.022 | settling response |

These are visual animation parameters, not physiological measurements or clinical heart-rate representations.

## Acceptance gates

- [x] Uploaded source dimensions and approximate heart bounds recorded.
- [x] Black background and red-only palette defined.
- [x] External intact silhouette and major vessel projections represented as editable SVG paths.
- [x] Independent 4 Hz pulse and 4-second/120-slot turntable authored.
- [x] Five selectable visual modes authored.
- [ ] Compare rendered silhouette and internal pixel clusters at native 447 × 447 against the source.
- [ ] Inspect all 120 rendered frame states, including 119 → 000 seam.
- [ ] Browser validation across target engines; confirm 30 FPS scheduling on target hardware.
- [ ] Validate pulse timing with a frame/animation profiler.
- [ ] Obtain visual acceptance before production runtime integration.

## Known limitations

This is a hand-authored vector approximation guided by the uploaded reference, not a lossless pixel trace or a claim of 100% pixel identity. CSS 3D transforms and horizontal foreshortening provide a pseudo-3D turntable; a single 2D source cannot reveal or validate the posterior surface. Browser scheduling and device load may reduce actual frame delivery.
