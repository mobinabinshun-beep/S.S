# Adrenaline Engine — Pixel Heart Vector Trace (Reference Revision 2)

**Document ID:** MSS-ADRENALINE-HEART-PIXEL-TRACE-002  
**Reference:** uploaded 447 × 447 RGB pixel-art heart  
**Canonical vector:** `assets/adrenaline-heart-pixel-red.svg`  
**Preview:** `docs/adrenaline-heart-preview.html`  
**Strategy:** `m-ss/docs/ADRENALINE-HEART-REFERENCE-120F-002.md`

## Source scan

- Canvas: 447 × 447 px, RGB.
- Approximate foreground bounds: x=104–342, y=23–397, including superior vessel branches; main myocardium approximately x=104–342, y=84–397.
- Original palette: magenta/red tissue, cyan/turquoise highlights, near-black pixel contour and dark dithering.
- Target palette: black scene; oxblood, crimson, scarlet, magenta-red and pale pink-red only.
- Excluded: pale background, white sticker/keyline, labels and UI.

## Layer trace map

1. `#heart`: overall intact silhouette and contour.
2. `#great-vessels`: superior vertical vessel, arch-like branch forms and transverse upper vessel.
3. `#atria`: upper left and right tissue masses.
4. `#ventricles`: lower asymmetric ventricular silhouette and inferior apex.
5. `#coronaries`: high-contrast branching surface paths.
6. `#veins`: secondary surface channels.
7. `#surface-pixels`: reference-inspired pixel blocks, dithering and 6 px grid.
8. `#edge-highlights`: stepped light-catching contour fragments.

## Timing scan

- 120 displayed frame slots / 4 seconds = 30 FPS.
- One full Y-axis revolution per 4 seconds.
- 4 Hz independent pulse = 16 pulse cycles per four-second turntable.
- Five profiles: baseline, stress, acute-stress, exertion, recovery.

## Limitations

This is a structured manual vector reconstruction, not automatic lossless pixel segmentation. The image is stylized and cannot support hidden posterior anatomy. The turntable is a 2D pseudo-3D illusion, not a real 3D model. Browser rendering is subject to scheduling and performance constraints.

## Acceptance gates

- [x] Reference dimensions recorded.
- [x] Editable SVG path layers created.
- [x] Black/red art direction applied.
- [x] 120-slot 30 FPS turntable and 4 Hz pulse authored.
- [ ] Pixel-level visual comparison and refinement.
- [ ] Inspect all frame slots and loop seam.
- [ ] Browser timing validation.
- [ ] Production Adrenaline renderer acceptance.
