# Adrenaline Engine — Pixel Heart Orbit Animation

**Document ID:** MSS-ADRENALINE-HEART-ORBIT-002  
**Source asset:** `assets/adrenaline-heart-pixel-red.svg`  
**Preview:** `demos/adrenaline-heart-orbit.html`  
**Status:** SVG vector asset and browser animation prototype committed; visual review and runtime integration pending.

## 1. Reference lock

- Reference raster: 447 × 447 RGB.
- Heart foreground bounds detected at x=104, y=50, width=239, height=347.
- The pale background and white sticker contour are excluded from the intended asset.
- Pixel-art contour and internal region structure are retained as the visual target.
- Original cyan/mint regions are remapped to red-only values; this is a deliberate art-direction change, not color-faithful reproduction.

## 2. Visual contract

- Background: pure black.
- Heart: dark burgundy, crimson, red, hot pink-red and pale red highlights.
- Keep the upright, long-axis vertical pose and recognizable pixel contour.
- Preserve pixel-art edge character; do not smooth into a generic vector heart.
- No labels, UI, captions, sticker border, extra props or anatomical cutaway.

## 3. SVG scan / vector stages

### Stage 1 — Foreground isolation
1. Read the 447 × 447 RGB reference.
2. Separate the saturated/dark heart pixels from the low-saturation light background.
3. Retain the largest connected foreground component.
4. Preserve the heart's upright bounding silhouette and exclude the sticker edge.

### Stage 2 — Region segmentation and palette remap
1. Partition the foreground into six luminance regions.
2. Preserve distinct pixel clusters as editable vector paths.
3. Map all six regions to the red palette: `#25000b`, `#570018`, `#970026`, `#d20b42`, `#f02b66`, `#ff7897`.
4. Keep each tone as an independently addressable SVG path.

### Stage 3 — Pulse loop
- SVG group: `heart-motion`.
- Frequency: 4 cycles per second (4 Hz).
- Period: 250 ms.
- The pulse uses small scale changes, not translation, to suggest systolic contraction and diastolic recovery.
- Reduced-motion preference disables the pulse.

### Stage 4 — Faux-3D horizontal orbit
- HTML wrapper: `demos/adrenaline-heart-orbit.html`.
- Axis: vertical Y axis through the heart center.
- Rotation: one full 360-degree loop every 12 seconds.
- Frame stepping: 30 discrete transform samples per loop (30 FPS target).
- Perspective: 1000 px; black environment; no additional scene elements.
- The 2D vector remains the source plane. Perspective and rotation create a 2.5D illusion; they do not constitute a true 3D mesh or anatomically reconstructed rear surface.

## 4. Layer and animation architecture

| Layer | Responsibility | Update cadence |
|---|---|---|
| Background | Solid black | Static |
| Vector silhouette / color regions | Pixel-art heart appearance | Static |
| Heart motion group | Contract / relax pulse | 4 Hz |
| Orbit wrapper | Y-axis rotation and perspective | 30 transform steps per orbit second |
| Reduced-motion rule | Accessibility fallback | On preference |

Pulse and orbit are independent CSS timelines. The pulse is embedded in the SVG; orbit is applied by the HTML host. This avoids coupling heartbeat phase to rotation angle.

## 5. Adrenaline Engine integration boundary

1. Load the SVG as a visual asset, not as medical or physiological simulation.
2. Host it in a scene/card frame with a black background and stable center anchor.
3. Keep the orbit wrapper separate from the heart SVG so camera/orbit speed can be tuned without changing vector geometry.
4. Expose pulse frequency and orbit duration as future configuration values only after the engine's animation contract is located and approved.
5. Do not claim engine integration, runtime scheduling, GPU rendering, or 3D mesh support from this standalone browser prototype.

## 6. Validation gates

- [x] Source dimensions and foreground bounds recorded.
- [x] Existing vector asset upgraded to include a 4 Hz pulse loop.
- [x] Heart remains in a vertical upright composition.
- [x] HTML orbit prototype created with perspective and 30-step rotation.
- [x] Black stage and red-only heart art direction retained.
- [ ] Compare SVG render against source at native 447 × 447 and enlarged scale.
- [ ] Manually inspect pixel-edge fidelity and repair merged/simplified regions.
- [ ] Verify 4 Hz pulse timing and 30-step orbit in target browsers.
- [ ] Confirm reduced-motion behavior.
- [ ] Integrate with Adrenaline Engine only after its scene/animation contract is confirmed.

## 7. Known limitations

- Six-tone segmentation is a stylized vector trace; it is not guaranteed pixel-for-pixel identical to the source.
- Rotation of one 2D plane cannot reveal unseen anatomy. The rear view is a mirrored 2D illusion.
- Browser CSS animation is a prototype. Exact frame pacing depends on display refresh, browser scheduling and device load.
- The 4 Hz visual pulse is an art-directed animation rate, not a medical heart-rate model.


## 8. Runtime profile synchronization

The dedicated engine-facing profile is `m-ss/engine/adrenaline/pixel-heart-profile.xml`. Its synchronized browser preview is `m-ss/demos/adrenaline-heart-pixel-motion-002.html`; consolidated debug and integration notes are in `m-ss/docs/ADRENALINE-PIXEL-HEART-RUNTIME-001.md`. The canonical orbit is a complete 360° Y-axis turn every 12 seconds, sampled in 360 CSS steps (30 steps/second target). Earlier 30-step-per-12-second and ±18° oscillation descriptions are superseded. SVG pulse remains 4 Hz and independent from the orbit transform.
