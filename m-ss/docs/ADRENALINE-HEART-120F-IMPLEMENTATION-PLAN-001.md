# NUGS Adrenaline Engine — 120-Frame Pixel Heart Production Plan

**Document ID:** MSS-ADRENALINE-HEART-120F-PLAN-001  
**Repository:** `mobinabinshun-beep/S.S`  
**Canonical SVG:** `assets/adrenaline-heart-pixel-red.svg`  
**HTML preview:** `assets/adrenaline-heart-120f.html`  
**Related trace record:** `m-ss/docs/ADRENALINE-HEART-PIXEL-TRACE-001.md`  
**Status:** Implementation plan and repository source updated; browser/device QA remains open.

## Objective

Build a continuously looping, upright, red pixel-vector heart on a pure black field. The supplied pixel-art image is the visual authority. The result uses 2D vector layers, pixel-preserving geometry, a 120-state turntable, and a separate heartbeat oscillator to create a controlled pseudo-3D impression without claiming a true 3D mesh.

## Non-negotiable visual constraints

- Heart stays upright throughout the full revolution; superior vessels remain superior and the apex remains inferior.
- The image itself is the focal point. No labels, buttons, UI panels, or additional background imagery.
- Black background: `#000000`.
- Red-only art direction: crimson, scarlet, burgundy, oxblood and near-black contour.
- Preserve the reference's pixel-art edge language and recognizable vessel/chamber silhouette.
- Do not describe this stylized reference as clinically accurate anatomy.

## Timing and frame arithmetic

- Turntable samples: 120.
- Render cadence: 30 frames per second.
- Revolution duration: 120 ÷ 30 = 4 seconds.
- Heartbeat: 4 cycles per second (one cycle every 250 ms).
- Heartbeats per revolution: 4 × 4 = 16.
- The rotation and heartbeat clocks are independent.
- The 120 samples are temporal orientation states, not 120 separately hand-drawn anatomical views. The current rear-facing half uses a mirrored 2D projection and cosine foreshortening.

## Layer stack

1. **Scene** — pure black fill; no external scenery.
2. **Ambient shadow** — restrained dark-red radial falloff behind the heart.
3. **Silhouette** — dark oxblood contour preserving the irregular pixel silhouette.
4. **Base heart mass** — primary red pixel-run path regions.
5. **Secondary color regions** — tonal blocks that preserve the source's magenta/cyan-derived visual segmentation while converting it to the red palette.
6. **Vessel and surface detail** — the source's superior vessel branches and visible surface marks remain part of the traced illustration.
7. **Pulse envelope** — small scale and luminance changes, applied to the heart group rather than individual paths.
8. **Yaw projection** — cosine foreshortening, horizontal compression, and mirrored rear-facing half; rotation origin stays at the heart center.

## Animation architecture

The SVG is the canonical visual asset. The HTML preview is only a minimal black viewport that loads the SVG. The SVG runtime uses two independent timing systems:

- **Turntable clock:** four-second cycle, sampled into 120 orientation states at a target 30 FPS.
- **Pulse clock:** 250 ms period, equivalent to 4 Hz.

Five presentation presets are exposed by the preview query parameter:

| Mode | Value | Visual intent |
|---|---:|---|
| Idle | 0 | Lowest pulse emphasis |
| Calm | 1 | Restrained pulse and yaw |
| Alert | 2 | Baseline emphasis |
| Stress | 3 | Stronger pulse and glow |
| Peak | 4 | Highest pulse emphasis |

Mode presets are art-direction parameters, not physiological simulation. Actual gameplay or engine stress values must be mapped to these presets by the runtime layer, not embedded as medical claims in the artwork.

## Production phases

### Phase 0 — Reference lock
- Preserve the uploaded 447 × 447 reference as the immutable visual source.
- Record crop bounds, orientation, palette mapping and the exclusion of the white sticker/canvas.
- Do not substitute a generic stock heart or an unrelated anatomical drawing.

### Phase 1 — Pixel-region extraction
- Isolate the saturated heart pixels.
- Separate the pale canvas and sticker border.
- Preserve pixel clusters and contour steps.
- Record any simplification introduced by path conversion.

### Phase 2 — SVG reconstruction
- Maintain editable vector paths.
- Separate the black background from heart artwork.
- Retain dark contour, red tonal hierarchy and visible superior vessels.
- Keep geometry crisp; avoid blur that erases the pixel-art character.

### Phase 3 — Turntable projection
- Set the pivot at the visual center of the heart.
- Keep the long axis vertical.
- Use 120 discrete angular samples across a four-second revolution.
- Use cosine foreshortening around the vertical yaw axis.
- Mirror the rear-facing 2D projection only as a deliberate illusion; do not imply unseen anatomy was reconstructed.

### Phase 4 — Heartbeat motion
- Run a separate 4 Hz oscillator.
- Apply a restrained two-stage contraction/relaxation envelope.
- Avoid excessive global scaling that changes the silhouette beyond the reference.
- Keep pulse timing independent from yaw so the two loops do not visibly lock together.

### Phase 5 — Five mode presets
- Preserve one canonical asset and one animation implementation.
- Select idle/calm/alert/stress/peak parameters through the runtime state.
- Keep mode differences in pulse amplitude, glow and subtle yaw emphasis only.
- Do not create five divergent copies of the heart geometry.

### Phase 6 — HTML runtime preview
- Keep the HTML wrapper minimal and black.
- Center the SVG without adding visible controls.
- Confirm the SVG loads as a standalone asset.
- Confirm mode selection is deterministic.

### Phase 7 — Validation and integration
- Compare still frames against the supplied reference at native scale.
- Capture all 120 turntable states.
- Check the first/last frame seam.
- Measure actual frame pacing at the target 30 FPS.
- Verify the pulse frequency remains 4 Hz during rotation.
- Test browser tab throttling and reduced-motion behavior.
- Integrate into the Adrenaline Engine only after visual and performance acceptance.

## Acceptance checklist

- [x] Canonical SVG exists in `assets/`.
- [x] Minimal HTML preview exists in `assets/`.
- [x] Black background and red palette are specified.
- [x] Upright orientation is specified.
- [x] 120 orientation samples / 30 FPS / four-second revolution are specified.
- [x] Independent 4 Hz pulse is specified.
- [x] Five mode values are specified.
- [ ] Automated XML parse and SVG structural validation in CI.
- [ ] Browser render and visual-difference review.
- [ ] 120-state capture and frame pacing review.
- [ ] Pulse frequency measurement at runtime.
- [ ] Seamless loop acceptance.
- [ ] Performance profile on target NUGS runtime hardware.
- [ ] Final integration approval.

## Known limitations

- The source is stylized pixel art, not a medical reference plate.
- The current animation creates a pseudo-3D impression with 2D transforms; it is not a volumetric model.
- A mirrored rear-facing projection cannot show correct posterior anatomy.
- 30 FPS is the target cadence. Actual frame delivery depends on browser/runtime scheduling and hardware.
- 4 Hz is an artistic pulse-loop rate requested for this animation, not a normal resting human heart rate.
