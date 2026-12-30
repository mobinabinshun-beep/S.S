# Adrenaline Engine — Pixel Heart Vector Trace 002

**Document ID:** MSS-ADRENALINE-HEART-PIXEL-TRACE-002  
**Canonical asset:** assets/adrenaline-heart-pixel-red.svg  
**Preview:** assets/adrenaline-heart-120f.html  
**Source:** uploaded 447 × 447 RGB image.

## Scan and reconstruction
- Saturated foreground bounds: x=104..341, y=50..394.
- Pale canvas and white sticker keyline excluded.
- Six tonal clusters mapped to oxblood, burgundy, crimson, scarlet and pale red.
- Horizontal same-color runs encoded as editable SVG path geometry at a 5 px trace grid; crisp-edge rendering retains the source pixel-art character.
- Dark silhouette contour restored as a separate vector path.
- Background is pure black; no labels or interface elements.

## Motion contract
- 120 discrete turntable samples per 4-second loop (30 FPS target).
- One full apparent vertical-axis revolution per loop.
- Independent 4 Hz heartbeat, not phase-locked to the turntable.
- Cosine foreshortening, reverse-half mirroring, slight tilt and shadow provide a 2D pseudo-3D effect.
- Five modes: mode 0 idle, 1 calm, 2 alert, 3 stress, 4 peak.
- Apex remains inferior and the heart stays portrait-oriented.

## Accuracy boundary
Only the visible front-facing reference is available. The reverse half is a mirrored 2D projection, not unseen posterior anatomy or a medically accurate 3D model. No GLB/GLTF is claimed.

## Validation
- [x] Image dimensions and foreground bounds recorded.
- [x] Sticker/background excluded; black scene and red palette applied.
- [x] SVG vector path payload and independent motion clocks authored.
- [ ] Browser visual comparison and all-frame seam QA.
- [ ] Target-device 30 FPS profiling.
- [ ] Visual acceptance before production runtime integration.
