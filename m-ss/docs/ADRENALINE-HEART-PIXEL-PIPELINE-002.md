# Adrenaline Pixel Heart — Vectorization & Motion Blueprint

- Document ID: MSS-ADRENALINE-HEART-PIXEL-PIPELINE-002
- Reference: user-provided 447 × 447 RGB image
- Deliverables: `assets/adrenaline-heart-pixel-red.svg` (canonical) and `assets/adrenaline-heart-pixel-120f.svg` (versioned motion candidate)
- Status: committed vector-animation candidate; browser/device acceptance pending
- Runtime class: SVG 2D vector layers + procedural pseudo-3D motion

## 1. Reference lock

The supplied reference is a pixel-art anatomical heart sticker on a pale background. The reconstruction target preserves the recognizable pixel silhouette, superior vessel branches, asymmetric ventricular mass, central cyan-highlighted regions, deep magenta shadows, and dark pixel contour. The sticker's white border and pale background are excluded. Cyan/teal source regions are remapped into a red-only palette for the requested engine presentation.

The source file is 447 × 447 RGB. Foreground isolation uses saturation/value segmentation followed by the largest connected component. Six luminance clusters are ordered from darkest to brightest and mapped to:
- `#21000a`
- `#4b0017`
- `#820022`
- `#bd0738`
- `#ed2858`
- `#ff7890`

The vector candidate traces the six regions as independent closed SVG paths. The contour extraction is simplified on a 112 × 112 working grid and mapped back to the 447 × 447 viewBox. This is a compact editable vector approximation of the source pixels, not a mathematically lossless one-path-per-source-pixel transcription. Final pixel-perfect acceptance requires overlay comparison at native resolution and manual correction of discrepant boundary pixels.

## 2. Vectorization stages

### Stage 0 — Source normalization
1. Preserve the original upload unchanged as the visual reference.
2. Record source dimensions and RGB mode.
3. Separate heart foreground from the white sticker border and pale background.
4. Keep the largest connected saturated component; inspect detached small components before discarding.

### Stage 1 — Silhouette lock
1. Extract the external heart contour from the foreground mask.
2. Retain the vessel tips, outer auricle/ventricular contour, and inferior apex.
3. Remove the sticker's white outline.
4. Validate the silhouette against the source at 447 × 447 before adding color.

### Stage 2 — Six-tone segmentation
1. Quantize the heart pixels into six color/luminance clusters.
2. Sort clusters by luminance.
3. Map all source hues, including cyan, into the red palette listed above.
4. Trace each region as a separate closed path.
5. Keep region paths editable and independently recolorable.

### Stage 3 — SVG composition
- Canvas and viewBox: 447 × 447.
- Background: black-to-near-black radial field.
- Geometry: six vector path layers; crisp pixel-aligned rendering.
- Edge: dark contour stroke, restrained red shadow/glow.
- No sticker outline, labels, UI, or unrelated scene objects.

## 3. Motion engineering contract

The SVG runs a 4-second, 120-logical-frame cycle:
- Rotation sampling: 30 frames per second (120 frames / 4 seconds).
- Pulse frequency: 4 beats per second (16 pulse cycles in each 4-second loop).
- Five selectable presentation modes are exposed through URL parameter `?mode=0` through `?mode=4`: idle, alert, calm, stress, peak.
- The heart remains upright in its resting pose. Rotation is simulated around a vertical axis using horizontal scale/perspective compression, small vertical parallax, and subtle tilt. The silhouette is never turned upside down.
- Pulse uses a restrained vertical expansion and red glow modulation, layered over the continuous turntable rotation.
- The cycle wraps at frame 119 → frame 0 without resetting the heart to a different pose.

### Frame model

For frame index `f ∈ [0,119]`:
- `t = f / 120`
- `yaw = 2πt × modeYaw`
- `pulsePhase = (elapsedSeconds × 4) mod 1`
- `beat = max(0, sin(2π × pulsePhase))^8`

The SVG animation uses requestAnimationFrame but changes the pose only when the 30 FPS frame index changes. Pulse phase is evaluated against elapsed time, preserving four pulses per second while the turntable advances.

## 4. Layer stack

1. Black radial background.
2. Low-opacity red ambient halo.
3. Turntable transform group.
4. Heart depth/pulse transform group.
5. Six-tone vector path group.
6. Dynamic red drop-shadow accent.

The paths are generated from compressed embedded contour data when the SVG is opened in a modern browser with SVG scripting and `DecompressionStream` support. The vector path data remains embedded in the SVG asset; the image is not a linked raster.

## 5. Five engine modes

| Mode | URL | Intent | Motion profile |
|---|---|---|---|
| Idle | `?mode=0` | Neutral standby | Baseline yaw and pulse |
| Alert | `?mode=1` | Alert response | Slightly stronger pulse and turn |
| Calm | `?mode=2` | Low arousal | Reduced pulse and turn |
| Stress | `?mode=3` | Stress response | Stronger pulse and turn |
| Peak | `?mode=4` | Peak activation | Maximum authored pulse/turn |

These are visual presets only. They do not claim physiological validity or read live engine stress data.

## 6. Acceptance gates

- [x] Reference dimensions and color mode recorded.
- [x] Sticker/background excluded from foreground mask.
- [x] Cyan source hue remapped into red palette.
- [x] Six separately editable vector regions embedded.
- [x] Black background and red ambient treatment included.
- [x] 120-frame / 4-second motion cycle authored.
- [x] 30 FPS turntable sampling authored.
- [x] 4 pulses per second authored.
- [x] Five visual modes authored.
- [ ] Browser render test across supported browsers.
- [ ] Pixel-overlay review at native 447 × 447 resolution.
- [ ] Manual correction of remaining contour/cluster mismatches.
- [ ] Motion seam verification by capturing frames 0, 119, and wrap.
- [ ] Performance and memory test on target devices.
- [ ] Adrenaline Engine runtime binding and acceptance.

## 7. Known limitations

- The image is a stylized pixel-art illustration, not a clinical anatomical reference.
- This deliverable is 2D SVG with pseudo-3D yaw; it is not a true 3D mesh and cannot reveal anatomically correct unseen sides.
- Six-cluster quantization and contour simplification can merge tiny color islands and shift boundary pixels. Do not describe the current trace as 100% pixel-identical until the overlay gate passes.
- Rotation is a 2D perspective illusion. Additional authored views or a real 3D model are required for physically correct all-angle anatomy.
- The current mode selector is a presentation parameter; no unverified Adrenaline/Stress runtime API is called.

## 8. Next implementation sequence

1. Render the SVG at native size and compare it with the source using a 50% opacity overlay.
2. Correct silhouette and vessel-tip discrepancies before touching shading.
3. Correct six-tone region boundaries and inspect the heart at 4× nearest-neighbor scale.
4. Capture all 120 frames and verify the 30 FPS yaw cadence and 4 Hz pulse count.
5. Verify each of the five modes and loop continuity.
6. Integrate only after the runtime contract and target browser support are confirmed.
