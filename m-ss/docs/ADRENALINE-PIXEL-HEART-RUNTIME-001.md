# Adrenaline Engine — Pixel Heart Runtime Profile

**ID:** MSS-ADRENALINE-PIXEL-HEART-001  
**Canonical config:** `m-ss/engine/adrenaline/pixel-heart-profile.xml`  
**Canonical preview:** `m-ss/demos/adrenaline-heart-pixel-motion-002.html`  
**Vector:** `assets/adrenaline-heart-pixel-red.svg`

## Purpose

This is the separate, declarative runtime profile for the S.S / NUGS StressEngine heart animation. It consolidates the existing pixel-trace and motion specifications without mixing this stylized pixel heart with the separate realistic anatomical-heart candidate.

## Single source of truth

| Setting | Canonical value | Implemented in |
|---|---|---|
| Canvas | 447 × 447, black | SVG viewBox and preview |
| Orientation | Upright, vertical long axis | SVG composition |
| Palette | Six red tones | SVG tonal paths |
| Pulse | 4 Hz, 250 ms, stepped | SVG `#heart-pulse` |
| Orbit | Y axis, full 360° | HTML `#orbit` |
| Orbit period | 12 seconds | HTML keyframes |
| Orbit sampling | 360 steps / 12 s = 30 steps/s target | HTML `steps(360,end)` |
| Perspective | 1000 px | HTML stage |
| Reduced motion | Disable pulse and orbit | SVG and HTML media queries |

## Debug findings and corrections

1. The previous SVG had mismatched group closures at the document tail. This made the XML malformed and could cause browsers to reject the SVG, producing a broken-image icon. The closing group structure has been corrected.
2. The old root preview used `steps(30,end)` across a 12-second loop. That is 2.5 transform steps per second, not 30. It is now `steps(360,end)`, which targets 30 steps per second over 12 seconds.
3. The old secondary preview used a short oscillation between -18° and +18°, not a complete 360° orbit. The canonical preview now rotates continuously around the Y axis through 360°.
4. The preview's asset URL is relative to its actual directory: `../../assets/adrenaline-heart-pixel-red.svg` from `m-ss/demos/`; `../assets/adrenaline-heart-pixel-red.svg` from `demos/`.
5. Pulse and orbit remain independent: pulse is inside the SVG; orbit is on the HTML wrapper. This avoids two competing pulse transforms.

## Integration rules

- Load the XML profile as declarative configuration and resolve the SVG path from repository root.
- Keep the SVG asset, HTML presentation and engine profile separate.
- Do not use the photorealistic anatomy candidate as a substitute for this pixel-art animation.
- No undocumented StressEngine API, scheduler or renderer is assumed by this profile.
- Browser preview is independently viewable; actual in-engine integration requires an adapter to the documented engine contract.

## Acceptance

- [x] Correct SVG group nesting committed.
- [x] One 4 Hz pulse timeline.
- [x] Full Y-axis 360° orbit loop.
- [x] 30-step-per-second target over a 12-second orbit.
- [x] Correct relative asset paths in both preview locations.
- [x] Separate XML engine profile created.
- [x] Reduced-motion behavior retained.
- [ ] Verify image rendering in deployed GitHub Pages/browser context.
- [ ] Compare the rendered vector against the 447 × 447 reference.
- [ ] Bind the declarative profile through the actual StressEngine adapter.
