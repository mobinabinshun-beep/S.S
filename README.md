# S.S — Street Stars

**Build:** 0.10.19 · **Status:** Three-wall concurrent graffiti / sticker reveal integrated  
**IP:** N.U · **Source episode:** S.S 1 C *** — STREET STARS: Childhood Origins

S.S is the childhood story of Mohammad. M-S.S is the separate adult-Mohammad game in `m-ss/`; they share narrative continuity, not an executable, character age portrayal, or gameplay loop.

## Play

[Play S.S on GitHub Pages](https://mobinabinshun-beep.github.io/S.S/)

- Move: WASD / arrow keys, or click a walkable point.
- Interact: click a character/object, or Space / E.
- Sprint: Shift.
- Pause: P or the on-screen button.
- Sound: M or the on-screen button.
- Touch controls are available on supported mobile layouts.

## Current story coverage

- Age 3: first bicycle encounter with Kwame, ball chase, family meal, next-day TNS visit, alley conflict and first aid.
- Age 4: the empty-lot playground, ball/bicycle conflict and group response are currently compressed into cutscene material; a dedicated playable episode is still required.
- Age 5: winter graffiti mission with Mohammad, Kwame and Ama, followed by police pursuit and a recoverable escape.
- Age 6: the aunt's club invitation, Ama's follow-up and registration remain canonical and are deferred to a later episode—not removed from the story.
 
## Kwame's four-person cycling crew (build 0.10.12)

- The opening crew is exactly four people: **Kwame + three green-clad friends**. It is not Kwame plus four additional riders.
- The three companions keep stable visual profiles across the opening encounter, family gathering and neighborhood steps: green leader, green arguer and quiet green rider.
- Their silhouettes, green wardrobe, headwear/eyewear and body language are identity cues so players can recognize them as Kwame's helpers across stages.
- These are companion/supporting NPCs; Mohammad remains player-controlled.

## Creator-signature skyline easter egg

The Milad Tower silhouette is an intentional Iranian-creator visual joke/easter egg within the street-culture and street-style language. It is designed to evoke nostalgia, déjà vu and the pleasure of discovering a familiar visual reference. It is **not** a claim that the story takes place in Tehran; the story's geographic setting remains unnamed.


The story is narrated in first person. Cutscene narration now preserves Mohammad’s “I” voice while the camera remains third-person and the player controls Mohammad; this is a deliberate game POV combination. The source text contains an upper/lower-street inconsistency in one age-three exchange. The original dialogue is preserved; only NPC/UI labels use “rival street” rather than silently choosing one side. The age-four source explicitly says Lower Street.

## Graffiti mission (build 0.10.19)

- Three physical villa walls each contain three separated decal cells; each wall is reserved by at most one active artist at a time.
- Mohammad chooses any available wall by clicking it; his decal placement is randomized within his free cell and always requires direct player input.
- Kwame and Ama independently select unreserved walls and paint concurrently with Mohammad and each other; they never claim the player's active wall or the same wall as one another.
- Finished cells remain occupied. A final overlap guard prevents painting over an existing decal; each completed G.S mark is revealed as a small die-cut sticker on the plaster.
- The existing 3+3+3 / 9-mark gameplay adaptation and police dispatch gate remain: IRPD pursuit begins only after all nine marks are complete.
- Wall reservations, bounded spray particles, the cached background, one Canvas and one demand-driven RAF are reused; no parallel renderer or per-wall loop is created.
- G.S uses the original path-based Wildstyle SVG. Diploma Regular is not embedded: its font file and license have not been verified.

## Stress, IRPD and impact feedback (build 0.10.18)

- Stress engine 1.3.0 uses prioritized modes (idle/running/combat/pursuit), immediate escalation and an 18-frame release debounce; bounded exponential smoothing remains delta-time based.
- Stress zones use hysteresis (danger exits below 63.7; escape exits below 30.4) so the HUD does not flicker at 33.4/66.7 while the stress value remains free to cross zones within 0..100.
- During police pursuit, the thin green `IRPD · PURSUIT` strip shows officer proximity/escort pressure. Police dispatch remains gated on the completed three-wall, nine-sticker team mission.
- Police dispatch is gated on all nine team graffiti marks: Mohammad 3/3, Kwame 3/3 and Ama 3/3. Completing Mohammad's three marks closes player tagging but does not cancel NPC work.
- Alley impact now records bounded rival damage and adds short hit flash/shake, pixel sparks and stylized ketchup-red droplets. Effects are capped at 48 and disposed at scene transitions; no realistic gore or player game-over.
- Stress simulation: sustained pursuit converged to 84/danger; an 8-frame input drop did not downgrade the mode/zone; recovery returned to 0/resist; alternating sprint input stayed bounded. V8 inline-script compile-only: PASS.
- Browser/mobile QA, actual frame-time/FPS/heap profiling and visual acceptance remain pending.

## Excitement & Stress Engine — reuse-first contract

- Display name: **NUGS Excitement & Stress Engine** (موتور هیجان و استرس); existing technical identifier `StressEngine 1.3.0` remains unchanged.
- Excitement/arousal, stress, adrenaline load and heart rate are dimensions/outputs of one engine; adrenaline is not a second engine.
- Extend the existing StressEngine state and vitals HUD. Blind replacement, a second engine/HUD/renderer/RAF, or rewriting without audit is prohibited by [NUGS-EXISTING-SUBSYSTEM-EXTENSION-NO-BLIND-REPLACEMENT-001](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project./blob/main/01-PROTOCOL-REGISTRY/NUGS-EXISTING-SUBSYSTEM-EXTENSION-NO-BLIND-REPLACEMENT-001-fa.md).

## Stress monitor visual contract (specification 1.0.3)

- The current `StressEngine 1.3.0` and vitals HUD are the canonical base: stress/adrenaline/zone, BPM, beat phase, ECG trace and lower tension bar already exist.
- The next visual pass is specified in [NUGS-STRESS-MONITOR-VISUAL-CONTRACT-001](https://github.com/mobinabinshun-beep/NU-Motor-Reservoir-NUGS/blob/main/docs/STRESS-MONITOR-VISUAL-CONTRACT-001-fa.md): four synchronized layers (anatomical heart, square translucent black frame with red beat pulse, BPM, top ECG trace) plus the lower loading bar.
- The red frame glow scales from faint edge-only RESIST through stronger ESCAPE to high-coverage DANGER; pulse remains synchronized to the existing beat state.
- S.S remains `STORY_NON_FATAL` under the existing childhood no-fail contract. The generic engine may support `FATAL_CRITICAL` for a product that explicitly approves it; it is not enabled for S.S by this documentation.
- **Anatomical heart candidate:** [ADRENALINE-HEART-SVG-CANDIDATE-002.svg](https://github.com/mobinabinshun-beep/NU-Motor-Reservoir-NUGS/blob/main/docs/ADRENALINE-HEART-SVG-CANDIDATE-002.svg) is stored in the canonical Motor Reservoir contract as a frozen, unintegrated candidate. It depicts the intact external heart in a dark open-thoracic field; no cutaway, labels, controls, independent animation clock or renderer. Integration, four-phase beatClock binding, anatomical review, visual acceptance and browser QA remain pending.
- **Status:** visual prototype integrated in build 0.10.18. The existing StressEngine 1.3.0 and single HUD/RAF are reused; the monitor has a responsive dock outside the game frame, stress/beat-driven red glow, original inline vector heart with four beat-clock phases, BPM, beat-clock-driven ECG trace and the existing three-zone stress/adrenaline bars.
- The frame glow reads normalized stress and beatPulse from the existing engine; heart phase and ECG dash offset read the same beatClock. No new timer, RAF, canvas, external asset or runtime was added. Existing 33.4/66.7 zone thresholds and hysteresis remain unchanged.
- The monitor now lives in a dedicated dock outside the game Canvas, so it cannot cover characters, clickable targets or the active scene. Desktop uses a horizontal dock; phone portrait uses a compact multi-row dock; short landscape uses a reduced-height dock with reserved space for touch controls. The game frame stays 16:9 and respects safe-area insets. Pinch zoom is not disabled. Low-power and reduced-motion tiers suppress the heart/ECG animation. The visual heart is a procedural placeholder, not the final medically reviewed/anatomically approved art asset; asset provenance/license review remains open.
- **QA:** GitHub source read-back and V8 compile-only checks are complete; no duplicate DOM IDs or missing referenced IDs. Browser/device visual QA, playtest, accessibility review and frame-time/heap benchmark remain pending; do not treat this prototype as owner-approved final art.

## Rendering and performance boundary

Engineering acceptance is governed by [NUGS-DUAL-ENGINEERING-BOUNDARY-001 v1.0.0](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project./blob/main/01-PROTOCOL-REGISTRY/NUGS-DUAL-ENGINEERING-BOUNDARY-001-fa.md): code correctness and the measured minimum supported browser/device are both hard limits. No performance gain is claimed without comparable before/after evidence.

The game retains one Canvas renderer, one demand-driven RAF loop, the existing static background cache and bounded sprite cache. Scene transitions and episode completion dispose transient movement targets, NPC graffiti actions, spray particles, police actors/chase state and audio references. The demand scheduler now also keeps RAF alive until the home-interior sibling choreography and each graffiti mark's reveal animation have actually completed; otherwise idle scenes still release RAF and audio. Episode completion additionally suspends the vitals-panel CSS animations, clears held input state and closes the audio/RAF lifecycle. Companion detail drawing is culled before cap/glasses/gesture work when outside the viewport. Ambient cloud/bird animation is disabled on low-power and reduced-motion tiers; the static cached neighborhood remains visible. The profiling snapshot reports device tier, ambient-layer policy and viewport activity. No parallel loop, renderer or repository was introduced.

Source read-back and V8 inline-script compile-only check: PASS. Browser/mobile playthrough, frame-time, FPS and heap measurements have not been run; no measured performance improvement or final visual acceptance is claimed.

## Canonical production references

- [Strategic Operational Roadmap — v1.0.136](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md) — S.S source audit, S0–S9 execution plan and staged acceptance checklists.
- [NPC & Graffiti Execution Specification — v1.2.12](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-NPC-GRAFFITI-EXEC-SPEC-001-fa.md)
- [Story-to-Production Traceability Matrix — v0.7.1](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-STORY-TO-GAMEPLAY-TRACEABILITY-001-fa.md)
- [S.S childhood story](https://medium.com/@The.World.of.Xbinshun.TWoXbi/s-s-1-c-street-stars-421fba9bd9aa)
- [N.U Visual Engine Book](https://medium.com/@The.World.of.Niroo.TWoN.N.C/n-u-visual-engine-book-5b909ece70a6)
- [N.U — The Grammar of Point of View in Narrative](https://medium.com/@The.World.of.Niroo.TWoN.N.C/n-u-the-grammar-of-point-of-view-in-narrative-bbb080908def)
- [The Art of Writing Without Dialogue](https://medium.com/@The.World.of.Niroo.TWoN.N.C/the-art-of-writing-without-dialogue-b19bf913ba86)

## M-S.S — separate adult game

[Play M-S.S](./m-ss/) · [M-S.S README](./m-ss/README.md)

Adult Mohammad is governed by the [Core Character Master Reference](https://github.com/mobinabinshun-beep/NU-Core-Reservoir-NUGS/blob/main/products/M-S.S/CHARACTER-MASTER-REFERENCE-fa.md). The current sprite is an improved procedural blockout, not final approved art.

## Current acceptance status

- Source read-back: PASS.
- V8 compile-only: PASS.
- Browser/device QA: PENDING.
- Human playtest and owner approval: PENDING.
- Performance measurements on low-end hardware: NOT MEASURED.
- Localization: English strings are hard-coded; no approved locale catalog, RTL/LTR layout, or translated cutscenes yet.
- Age-four playable episode, age-six episode, final character sheets and Diploma Regular font verification: OPEN.
