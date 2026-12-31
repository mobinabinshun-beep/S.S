# Adrenaline Engine — Pixel Heart Vector Trace 003

**Document ID:** MSS-ADRENALINE-HEART-PIXEL-TRACE-003  
**Canonical asset:** `assets/adrenaline-heart-pixel-red.svg`  
**Runtime preview:** `assets/adrenaline-heart-120f.html`  
**Reference:** user-supplied 447 × 447 RGB pixel-art heart.

## 1. Source scan and crop

- Source canvas: 447 × 447 px, RGB.
- Saturated heart foreground: approximately x=104..341, y=50..394.
- Pale canvas and white sticker keyline are excluded from the render.
- Heart remains upright: superior vessels at the top, ventricular apex inferior.
- Original cyan/mint and magenta/red color regions are remapped to a red-only family for the Adrenaline display: scarlet, crimson, burgundy, oxblood and dark contour.

## 2. Vector construction

- Preserve the source's deliberately blocky pixel-art language; do not smooth the silhouette into a generic anatomical icon.
- Encode the silhouette and internal color regions as editable SVG path geometry.
- Use crisp-edge rendering to preserve pixel boundaries.
- Keep the black scene background as a separate SVG rectangle.
- No labels, controls, decorative scene elements, or sticker outline are included in the heart artwork.
- The source image is a stylized illustration. This asset is a visual match study, not a medically validated anatomical model.

## 3. Animation contract

| Parameter | Contract |
|---|---|
| Output | SVG vector, hosted by a minimal HTML preview |
| Turntable | 120 discrete orientation samples |
| Playback | 30 FPS target |
| Turntable duration | 4 seconds per revolution |
| Yaw axis | Vertical axis through the upright heart |
| Foreshortening | Cosine-width projection with mirrored rear-facing half |
| Pulse | Independent 4 Hz oscillator |
| Phase relation | Pulse clock is independent of turntable clock |
| Loop | Continuous; no intended pause at the seam |
| Orientation | Portrait/upright, apex always inferior |

The 120 states represent 30 angular samples per second over a four-second revolution. The independent 4 Hz pulse produces 16 contractions during one complete revolution. The rear-facing half is a mirrored 2D projection; it is not a hidden posterior view.

## 4. Five Adrenaline modes

The preview selects a mode through the `mode` query parameter:

- `?mode=0` — idle: lowest pulse intensity.
- `?mode=1` — calm: restrained pulse and yaw.
- `?mode=2` — alert: baseline emphasis.
- `?mode=3` — stress: stronger pulse and glow.
- `?mode=4` — peak: highest visual pulse emphasis.

These are presentation presets only. They do not represent clinical heart-rate simulation or measured physiology.

## 5. Integration sequence

1. Keep this SVG as the canonical 2D source asset.
2. Load it in the HTML preview without adding UI over the artwork.
3. Preserve independent yaw and pulse clocks when integrating with the Adrenaline Engine.
4. Expose the five mode values through the engine's existing state interface; do not duplicate animation logic in five separate assets.
5. Profile the target runtime at 30 FPS and confirm the pulse oscillator remains at 4 Hz.
6. Only consider a GLB/GLTF replacement if a true volumetric rear view is later required.

## 6. QA status

- [x] Reference image inspected at 447 × 447 RGB.
- [x] Foreground bounds and upright orientation recorded.
- [x] Black background and red palette documented.
- [x] Vector source and HTML preview located in the repository.
- [x] 120-state / 30 FPS turntable contract recorded.
- [x] Independent 4 Hz pulse contract recorded.
- [x] Five mode mapping recorded.
- [ ] Browser screenshot comparison against the reference at native scale.
- [ ] Verify exactly 120 distinct orientation states over the 4-second cycle in the target browser.
- [ ] Verify frame pacing and dropped-frame behavior on target hardware.
- [ ] Verify seamless yaw seam and pulse continuity under tab throttling.
- [ ] Visual acceptance sign-off before production integration.

## 7. Accuracy boundary

A pixel-art reference cannot support a claim of 100% anatomical fidelity. The vector asset targets the supplied illustration's silhouette, color blocking, pixel character, and upright composition. It is not a complete human-heart anatomical model, a clinical visualization, or a true 3D reconstruction.
