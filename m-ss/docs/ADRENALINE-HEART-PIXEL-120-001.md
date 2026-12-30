# NUGS Adrenaline — Pixel Heart 120-State Plan 002

1. **Reference lock:** use the uploaded 447 × 447 RGB image; retain upright apex-down composition.
2. **Segmentation:** isolate saturated connected heart pixels; remove pale background and sticker edge.
3. **Vectorization:** quantize to six tonal clusters; map all source hues to red-family colors; encode pixel runs as SVG paths.
4. **Scene:** pure black background, centered organ, no labels or UI.
5. **Animation:** 120 turntable samples over 4 seconds at 30 FPS; independent 4 Hz pulse; one apparent vertical-axis revolution.
6. **Pseudo-depth:** cosine width projection, mirrored back half, subtle tilt and changing shadow. This is a 2D illusion only.
7. **Modes:** idle, calm, alert, stress and peak (query parameter mode=0..4).
8. **QA:** XML parse, browser review at native size, frame-step review, loop seam, independent heartbeat frequency and target-device frame profiling.
9. **Integration gate:** register through approved S.S/NUGS asset contracts only after visual acceptance. Do not claim a true 3D reconstruction from one view.
