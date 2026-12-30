# Adrenaline Heart — 30-Angle × 4-Phase SVG Frame Specification

**Document ID:** MSS-ADRENALINE-HEART-30X4-001  
**Version:** 1.0.0  
**Date:** 2026-12-30  
**Status:** Production specification; frame artwork generation and physiological validation pending.

## 1. Frame matrix

The deliverable is a matrix of **30 viewing angles × 4 cardiac phases = 120 independently authored XML SVG frames**.

- Angle set: 30 equally spaced views around the vertical axis, indexed `A00` through `A29`.
- Angular step: 360° / 30 = **12°**.
- Phase set: four ordered cardiac-state samples, indexed `P00` through `P03`.
- Each angle has its own four phase variants. Total: `A00P00` … `A29P03`.
- Every frame is a standalone, well-formed SVG document with consistent viewBox, canvas, coordinate conventions, IDs and palette.
- Do not generate the 120 outputs by merely rotating one front-view image and scaling it. Side and rear views require their own authored silhouettes and vessel placement.

## 2. Four cardiac phases

The four SVGs at each angle represent four sampled states of one natural cardiac cycle, not four separate heartbeats:

| ID | Phase | Visual/anatomical direction |
|---|---|---|
| P00 | Ventricular filling / late diastole | Relaxed ventricular walls; chamber volume increases; atrioventricular valves open in the simplified external depiction. |
| P01 | End-diastole / pre-systole | Ventricles at their filled state; transition into contraction. |
| P02 | Ventricular systole / ejection | Ventricular myocardium contracts; chamber volume decreases; outflow through aorta and pulmonary trunk is represented consistently. |
| P03 | Early diastole / relaxation | Ventricles relax; ejection ends; return toward filling state P00. |

The frame sequence loops P00 → P01 → P02 → P03 → P00. The four images are phase samples; the exact mechanical timing should be tuned to the chosen heart-rate profile. Avoid implying that 4 frames per cycle means four beats per second.

## 3. Rotation and playback timing

Keep rotation and cardiac phase as independent clocks:

- **Angular sampling:** 30 discrete view assets, each 12° apart.
- **Rotation playback target:** 30 frames per second when the renderer supports it. A 30-frame revolution at 30 fps lasts 1.0 second; this is a default only if one revolution per second is desired. Otherwise configure a fixed revolution period independently without changing the 30 authored angles.
- **Cardiac phase sampling:** four phase frames per heartbeat. Playback cadence is derived from the selected heart rate (BPM), not from the 30 fps rotation clock.
- At any instant, select one angle index and one phase index; render the corresponding cell in the 30 × 4 matrix.
- Rotation must remain continuous through the A29 → A00 seam. Cardiac phase must continue through P03 → P00 without resetting the rotation clock.

## 4. Asset naming and directory contract

Recommended file names:

```text
assets/heart-frames/
  angle-00/heart-A00-P00.svg
  angle-00/heart-A00-P01.svg
  angle-00/heart-A00-P02.svg
  angle-00/heart-A00-P03.svg
  ...
  angle-29/heart-A29-P00.svg
  angle-29/heart-A29-P01.svg
  angle-29/heart-A29-P02.svg
  angle-29/heart-A29-P03.svg
```

All files must use XML-compatible SVG markup and stable layer IDs such as `heart-body`, `great-vessels`, `coronary-vessels`, `pixel-highlights`, and `phase-deformation`. Keep the black background and red/crimson pixel-art material treatment consistent across all views.

## 5. Geometry and visual continuity requirements

1. Preserve a stable anatomical scale, center point and baseline orientation across the 30 angles.
2. Keep the heart upright in the composition; rotation is around the vertical axis through the heart's center.
3. Build angle-specific silhouettes for front, oblique, side, rear-oblique and rear views. A single 2D front image cannot reveal genuine side/rear anatomy.
4. For each angle, apply phase-specific deformation to the same underlying anatomical design so that all four states remain recognizable as one heart.
5. Keep pixel-grid logic consistent: use a shared logical pixel scale and avoid arbitrary per-frame smoothing or palette shifts.
6. Ensure vessels remain attached and anatomically coherent as the view changes.
7. Do not add labels, UI, decorative borders or unrelated scene elements.

## 6. Acceptance tests

- [ ] Exactly 120 SVG files exist: 30 angles × 4 phases.
- [ ] Every SVG parses as valid XML and renders independently.
- [ ] Angle indices are spaced by 12° and the A29/A00 seam is visually continuous.
- [ ] Each angle has exactly P00, P01, P02 and P03.
- [ ] Four phase states visibly differ in plausible ventricular filling, contraction, ejection and relaxation.
- [ ] Phase transitions loop smoothly and do not alter the rotation timing.
- [ ] Rotation period remains fixed when BPM changes.
- [ ] BPM changes alter only the phase clock.
- [ ] Front, side and rear views are authored views, not a mirrored or flattened front-view shortcut.
- [ ] Visual and anatomical review is completed before production approval.

## 7. Implementation boundary

This document defines the frame architecture and timing contract. It does not claim that all 120 frames have already been drawn, extracted or validated. The existing red pixel SVG and orbit demo are prototype assets only. The 120-frame matrix is complete only after each angle/phase SVG is authored, committed, parsed and visually reviewed.
