# Adrenaline Engine — Pixel Heart Vector Trace

**Document ID:** MSS-ADRENALINE-HEART-PIXEL-TRACE-001  
**Asset:** `assets/adrenaline-heart-pixel-red.svg`  
**Status:** Vector-trace candidate; documentation committed; not runtime-integrated  
**Source:** User-supplied 447 × 447 reference image

## 1. Scope

This asset is a stylized pixel-art interpretation of the supplied heart reference. It is intentionally separate from the anatomically oriented, realistic heart specification and candidate SVG. It is not a clinically accurate anatomical model and must not replace the intact-heart 3D asset.

Target presentation:
- Solid black / near-black background.
- Heart silhouette and internal tonal regions rendered only in dark red, crimson, red, pink-red, and pale red.
- The white sticker border and the light source-image background are excluded.
- Cyan/turquoise source pixels are remapped into the red highlight range.
- Preserve the recognizable pixel-art contour and internal shading while using editable SVG vector paths.

## 2. Scan and vectorization stages

The SVG keeps the scan stages as named groups so each stage can be inspected or selectively hidden in an SVG editor.

### Stage 1 — Foreground isolation and silhouette

1. Read the source as a 447 × 447 RGB image.
2. Segment saturated/dark heart pixels from the low-saturation light background and sticker border.
3. Keep the largest connected foreground component as the heart region.
4. Trace its external contour and simplify the contour into an SVG path.
5. Store the silhouette in `#heart-outline` and render it through `#stage-1-silhouette`.

**SVG group:** `stage-1-silhouette`  
**Result:** A single closed outer path on a black field.

### Stage 2 — Color-region segmentation

1. Run six-cluster color quantization on the isolated heart pixels.
2. Order the clusters by luminance.
3. Map the six clusters to a red-only palette, replacing the source cyan tones with red/pink highlights.
4. Trace each quantized region as a closed SVG path.
5. Keep the regions as separate editable paths: `tone-1` through `tone-6`.

**SVG group:** `stage-2-color-regions`  
**Palette, dark to light:** `#25000b`, `#570018`, `#970026`, `#d20b42`, `#f02b66`, `#ff7897`.

### Stage 3 — Edge finish

1. Reuse the silhouette path rather than introducing a second independent outline.
2. Add a restrained red glow around the contour.
3. Add a dark edge stroke for separation from the black field.

**SVG group:** `stage-3-finish`  
**Result:** A finished red-on-black vector composition.

## 3. File and edit contract

- Source SVG: `assets/adrenaline-heart-pixel-red.svg`
- Canvas: `viewBox="0 0 447 447"`
- Main reusable silhouette: `heart-outline`
- Stage groups: `stage-1-silhouette`, `stage-2-color-regions`, `stage-3-finish`
- Individual color paths: `tone-1` … `tone-6`
- Background: radial near-black gradient, with black at the perimeter.
- All visible heart geometry is represented by SVG path data; no embedded raster image is required.

To inspect a particular scan result, toggle the corresponding stage group in an SVG editor. Stage 1 shows the silhouette, Stage 2 adds the six segmented color regions, and Stage 3 applies the finishing edge/glow.

## 4. Quality notes and limitations

- This is a 2D vector trace of a stylized reference, not a reconstruction of medically validated anatomy.
- Color quantization and contour simplification can merge tiny pixel clusters or soften some individual source pixels. The SVG paths remain editable for manual correction.
- The image's white sticker contour is deliberately omitted.
- The red-only palette is an art-direction transformation; it does not preserve the source cyan hue.
- This candidate has not been connected to the Adrenaline Engine runtime, and no runtime behavior or animation support is claimed.

## 5. Acceptance checklist

- [x] Source dimensions recorded.
- [x] Heart foreground isolated from the light sticker/background.
- [x] External silhouette represented as a reusable SVG path.
- [x] Six color regions represented as editable vector paths.
- [x] Cyan source tones remapped to red highlights.
- [x] Black background and red-only heart palette applied.
- [x] Scan stages named and independently inspectable in the SVG.
- [ ] Manual visual review at native size and at enlarged scale.
- [ ] Runtime integration and rendering test, if later requested.


## 6. Superseding motion pipeline

The follow-on implementation is documented in [ADRENALINE-HEART-PIXEL-MOTION-002](./ADRENALINE-HEART-PIXEL-MOTION-002.md). The SVG asset now has a shared `heart-orbit` transform group and a nested `heart-pulse` group so the pulse scales the complete artwork as one object rather than scaling every color island independently. A standalone HTML preview is available at [adrenaline-heart-pixel-motion-002.html](../demos/adrenaline-heart-pixel-motion-002.html).

The 4 Hz stepped pulse and perspective Y-axis orbit are presentation effects on a single 2D vector image. They do not create unseen anatomy or a true 3D mesh. The 30 FPS value is a target display cadence, not a browser scheduling guarantee. Visual comparison and runtime integration remain pending.


## 6. Successor animation implementation

The original static trace is now paired with the following successor assets:

- Animated vector: `assets/adrenaline-heart-pixel-red.svg` (version 2.0.0; 4 Hz pulse group).
- Browser orbit host: `demos/adrenaline-heart-orbit.html` (upright Y-axis orbit, 30-step transform loop).
- Staged production strategy: `m-ss/docs/ADRENALINE-HEART-ORBIT-002.md`.

The pulse and orbit are separate timelines. The SVG owns the 250 ms pulse cycle; the HTML host owns the 12-second full rotation loop. The orbit is a 2.5D presentation of a 2D vector plane, not a true 3D heart or a reconstructed posterior view. Pixel-perfect source equivalence and target-browser frame pacing remain validation tasks.


## 7. Runtime asset and preview links

The corrected animated SVG is configured by `m-ss/engine/adrenaline/pixel-heart-profile.xml`. Use `m-ss/demos/adrenaline-heart-pixel-motion-002.html` as the canonical browser preview. See `m-ss/docs/ADRENALINE-PIXEL-HEART-RUNTIME-001.md` for the asset-path and malformed-SVG debug record. The original scan stages and tone IDs remain stable.
