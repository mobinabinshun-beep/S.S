# Adrenaline Engine — Pixel Heart Vector Trace (Reference Revision)

**Document ID:** MSS-ADRENALINE-HEART-PIXEL-TRACE-001  
**Reference:** user-uploaded 447 × 447 RGB image  
**Canonical vector:** `assets/adrenaline-heart-pixel-red.svg`  
**Animation preview:** `assets/adrenaline-heart-120f.html`  
**Expanded production plan:** `m-ss/docs/ADRENALINE-HEART-PIXEL-120-001.md`  
**Status:** silhouette re-traced from the uploaded reference; color-region detailing and visual acceptance remain in progress.

## Scan record

- Source canvas: 447 × 447 px, RGB.
- Foreground heart bounds from saturation segmentation: x=104–341, y=50–395.
- The pale background and white sticker/keyline are excluded.
- Distinct source appearance: black pixel contour, magenta/red tissue, cyan/turquoise highlights, dark pixel dithering.
- Target palette: black background and red-only heart. Cyan is remapped to light red/pink rather than retained.
- The source shows a stylized pixel-art anatomical heart; it does not provide a back-side view or true 3D geometry.

## Vector construction stages

1. **Foreground mask:** isolate saturated connected heart pixels; reject the pale sticker/background.
2. **Contour trace:** create the reusable `#heart` closed SVG path from the uploaded image's outer boundary.
3. **Value and tissue layers:** separate base myocardium, shadows, highlights, vessel-like contours and pixel texture into editable SVG elements.
4. **Palette mapping:** use deep oxblood, crimson, scarlet and pale red; retain near-black contour separation.
5. **Scene conversion:** replace the light source field with a black radial field; keep the organ upright and centered.
6. **Motion assembly:** reuse the same SVG vector artwork for the 120-frame turntable and the independent 4 Hz pulse.

## Motion contract

- 120 turntable frame states over 4 seconds.
- 30 FPS target; nominal frame duration 33.333 ms.
- One 360° vertical-axis revolution per 4-second loop.
- Heartbeat: 4 cycles/second, phase-independent from the turntable.
- Horizontal cosine foreshortening and subtle perspective tilt create a 2D-to-3D illusion.
- This is a 2D vector animation technique, not a true 3D mesh or a fully observed reverse-side reconstruction.

## Acceptance state

- [x] Uploaded image dimensions recorded.
- [x] White sticker/background removed from the target composition.
- [x] Outer heart silhouette re-traced as an editable vector path.
- [x] Black scene field and red-only art direction applied.
- [x] Standalone 120-frame/30-FPS preview harness added.
- [ ] Fine internal color-region paths manually refined against the source at native resolution.
- [ ] Review all 120 states and loop seam.
- [ ] Browser/device frame-rate and 4 Hz beat validation.
- [ ] Adrenaline runtime integration and NUGS acceptance.

The SVG and HTML are development candidates. No production renderer integration or clinically validated anatomy is claimed.


## 6. 120-frame animation update

The canonical animated asset is now `assets/adrenaline-heart-pixel-red.svg` (version 2.1.0). Its animation hierarchy has been corrected so the orbit and pulse selectors are attached to real SVG groups.

- Orbit group: `motion-orbit`; 120 sampled keyframes over 4 seconds at 30 FPS, 360° yaw around the vertical axis.
- Pulse group: `motion-pulse`; 4 Hz, 16 pulses per four-second orbit.
- HTML preview: `docs/adrenaline-heart-preview.html`.
- XML manifest: `m-ss/docs/ADRENALINE-HEART-ASSET-MANIFEST-001.xml`.
- Strategy and acceptance gates: `m-ss/docs/ADRENALINE-HEART-REFERENCE-120F-001.md`.

The 3D impression is a 2D transform-and-shading illusion; no true 3D mesh or hidden-side anatomy is claimed.


## 7. Version 3.0.0 — timing and mode rebuild

The SVG orbit now completes one revolution per second, sampled at 30 angular positions per second. The four-second loop contains 120 displayed frames at 30 FPS and four complete revolutions. The heartbeat remains 4 Hz (250 ms period; 16 pulses per four-second loop), independent of the orbit.

Five pulse contours are selectable through the root SVG `data-mode`: `baseline`, `stress`, `acute-stress`, `exertion`, and `recovery`. Each profile retains 4 Hz and changes contraction amplitude/timing contour.

The phrase “30 orientation samples × 4 pulse phases = 120 composite states” is treated as the authored composite-state design target. The rendered output is still 30 FPS, not 120 displayed frames per second. Preview mode is selected using the `mode` query parameter.


## 8. Reference-aligned timing correction — revision 3.1.0

The active canonical SVG uses a four-second master loop with 120 discrete rendered frames (30 FPS). The vertical-axis turntable performs **one** 360-degree revolution per loop, therefore each rendered frame advances by 3 degrees. The independent 4 Hz pulse completes 16 cycles during the same loop. This supersedes earlier notes in this document that described four revolutions per loop or 12 degrees per rendered frame.

- SVG orbit group: `turntable`; CSS timing: `4s steps(120,end)`.
- SVG pulse group: `pulse`; CSS timing: `0.25s` per cycle.
- Five selectable root `data-mode` profiles: baseline, stress, acute-stress, exertion, recovery.
- Preview: `assets/adrenaline-heart-120f.html`.
- XML manifest: `m-ss/docs/ADRENALINE-HEART-ASSET-MANIFEST-001.xml`.

The turntable uses 2D horizontal foreshortening and mirrored projection to suggest depth. A single front-facing reference does not contain the rear anatomy; no actual rear geometry or true 3D mesh is claimed.
