# S.S — Street Stars

**Build:** 0.10.79 · **Status:** RAF handoff watchdog, automatic cutscenes and viewport/orientation-safe game loop implemented; browser regression and Pages verification pending  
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
- Phone rotation is optional: portrait remains playable; landscape layout adapts automatically when the user rotates the device.

Current source baseline: `index.html` Build 0.10.79, runtime commit `eb34532223d5abdebc8e8256cbbcdc1407a1a5a0`; browser diagnostics are in `73bbfe3aabc3161b65d76b24e4621febddaeae9c`. The browser failure showed the loop stopping after a mobile viewport resize while the document remained visible and unpaused. The viewport `IntersectionObserver` could suspend the game when the canvas briefly fell below its intersection threshold; it is now removed as a lifecycle gate. The RAF loop continues across resize/orientation changes and only yields when the document is actually hidden or the player manually pauses. The handoff watchdog clears the fade independently, the glint objective starts automatically, and cutscene dialogue auto-advances after a readable hold. Regression checks assert visible game pixels, transparent cinematic overlay, automatic movement/progression, and canvas motion after focus/visibility changes. Latest Actions and Pages verification are pending; device visual/audio/touch QA and measured physical-device performance remain pending. See [opening handoff incident record](docs/INCIDENT-OPENING-HANDOFF-BLACK-SCREEN-001-fa.md), [§10.13.12](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-CINEMATIC-STORY-EXECUTION-002-fa.md#101312-چرخش-اختیاری-و-گذار-خودکار-روایت-آغازین-build-01066) and [operation record](https://github.com/mobinabinshun-beep/Repository/blob/main/Operations/2027-01-01/SS-AUTO-CINEMATIC-HANDOFF-01066-OWNER-DIRECTIVE-fa.md). See [§10.13.12](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-CINEMATIC-STORY-EXECUTION-002-fa.md#101312-چرخش-اختیاری-و-گذار-خودکار-روایت-آغازین-build-01066) and [operation record](https://github.com/mobinabinshun-beep/Repository/blob/main/Operations/2027-01-01/SS-AUTO-CINEMATIC-HANDOFF-01066-OWNER-DIRECTIVE-fa.md).

## Latest owner correction — EP03-B01 / Build 0.10.60

- Collision/glint anchor moved to `(480, 350)` so Mohammad remains above the dialogue panel; the glint is now a restrained, tiny pavement reflection.
- Bicycle rider cadence follows the existing dt clock. Kwame now brakes, dismounts and stands beside the parked bicycle for dialogue/help; he mounts again for the farewell and pedals away only after the dialogue ends.
- Regression assertions cover collision framing, mounted/pedaling state and dismount. Actions #53097186798 and Pages #53097185780 PASS; human visual/touch QA for this revision is pending.
- [Owner acceptance amendment §10.13.5](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-CINEMATIC-STORY-EXECUTION-002-fa.md#10135-اصلاح-تکمیلی-مالک--قاب-برخورد-چرخه-دوچرخه-و-cue-ظریف-درخشش-build-01060).

## Canonical development control

- [Initial operational reconciliation and staged checklist](https://github.com/mobinabinshun-beep/Documentation/blob/main/01-REGISTERS/SS-MSS-INITIAL-OPERATIONAL-RECONCILIATION-20270101-001-fa.md) — current source/governance reconciliation; the strategic roadmap remains the only canonical roadmap.

- [S.S / M-S.S strategic operational roadmap](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md) — canonical staged plan v1.0.219, rendering/resource lifecycle, maps, gameplay, art, audio and localization.
- [S.S / M-S.S baseline audit and execution ledger](https://github.com/mobinabinshun-beep/Documentation/blob/main/01-REGISTERS/SS-MSS-BASELINE-AUDIT-20261231-001-fa.md) — current gate, source evidence, blockers and batch read-back records (v1.0.60).
- [S.S / M-S.S execution control dossier](https://github.com/mobinabinshun-beep/Documentation/blob/main/01-REGISTERS/SS-MSS-EXECUTION-CONTROL-20261231-001-fa.md) — reconciled source baseline, operational rules and staged acceptance checklists (v1.1.17).
- [S.S product identity & game-quality discovery — roadmap §69](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md#69-پرونده-کشف-هویت-محصول-و-ممیزی-استانداردهای-بازی-ss--discovery--product-quality-audit) — genre, art direction, gameplay, hostability, game standards, fun/audience testing and evidence-based quality rubric.


## Visual architecture and motion standard

- [S.S visual layer stack and implementation outputs](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-VISUAL-LAYER-STACK-AND-IMPLEMENTATION-001-fa.md) — S.S cinematic 2D pixel-art identity, the five runtime scene manifests (§10, visual spec v1.0.3), selectable back-to-front layers, panorama merging, viewport visibility, and micro-to-route animation loops.
- [NUGS visual layering and motion loops protocol](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project./blob/main/01-PROTOCOL-REGISTRY/NUGS-VISUAL-LAYERING-AND-MOTION-LOOPS-001-fa.md) — active cross-project standard; every stage selects only the layers required by its story and style.

## Cinematic execution reference

- [S.S cinematic story and gameplay execution spec](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-CINEMATIC-STORY-EXECUTION-002-fa.md) — screenplay, camera/blocking, NPC choreography, opening cutscenes, two gameplay handoffs and machine/human acceptance.
- Historical Build 0.10.57 is superseded and is not the current story authority. Build 0.10.60 follows the latest owner correction in screenplay §10.13.5: Sweet alone crosses first; blink is automatic; Mohammad follows the glint; Ryder warns and Smoke collides; Kwame arrives mounted and pedals, brakes and dismounts; the friends leave in Sweet → Ryder → Smoke order; Kwame helps and speaks while standing beside the parked bicycle; after the introduction he mounts again and pedals away after the farewell. Current automated validation and human QA remain pending.

## Performance / low-power behavior\n\n- Build 0.10.55 retains the existing single RAF and low-power pacing contract; no new renderer, scheduler or particle system was added.\n- Expensive backdrop blur and decorative monitor effects are reduced on the low-power tier. Story, controls, mission logic and scene assets are unchanged.\n- Browser regression: `tests/render-performance.browser.cjs`; asserts Sweet identity/age tier, skid progress, Kwame dismount progress, dialogue handoff and right exit. Build 0.10.56 Actions #136/#137 PASS. These are pacing targets, not measured device FPS.\n\n## Current story coverage

- **EP03-B01 / opening (Build 0.10.60):** owner-directed sequence and its latest correction are specified in screenplay §10.13.3–§10.13.5. Sweet alone crosses; a soft blink prepares Gameplay A; Mohammad follows the glint; Ryder's noisy pass precedes Smoke's collision and fall; Kwame arrives mounted and pedals, brakes, dismounts, then speaks/helps beside the parked bicycle; Sweet, Ryder and Smoke exit sequentially in that order; clicking Kwame opens the introduction cutscene; Kwame mounts, gives the farewell and pedals away before Gameplay C. Runtime and regression patches are committed; CI/Pages for the latest source and manual device QA remain pending.
- Age 3: first bicycle encounter with Kwame, ball chase, family meal, next-day TNS visit, alley conflict and first aid.
- Age 4: the empty-lot playground is a playable sequence (the previous general no-fail wording is superseded by the owner-directed mission-scoped failure/Game Over contract): recover the ball, follow it when the lower-street children pass it away, check the bicycles after Ama's cue, regroup with Kwame after the staged fall/recovery, then lead the group toward the parents. This is a gameplay adaptation of the recorded story beats; browser/device QA and human acceptance remain pending.
- Age 5: winter graffiti mission with Mohammad, Kwame and Ama, followed by police pursuit and a recoverable escape.
- Age 6: the aunt's club invitation, Ama's follow-up and registration remain canonical and are deferred to a later episode—not removed from the story.
 
## Kwame's four-person cycling crew (build 0.10.12)

- The opening crew is exactly four people: **Kwame + three green-clad friends**. It is not Kwame plus four additional riders.
- The three companions keep stable visual profiles across the opening encounter, family gathering and neighborhood steps; Sweet is a named bicyclist within the opening roster. Runtime identifiers for unnamed companions remain neutral and are not character aliases.
- Their silhouettes, green wardrobe, headwear/eyewear and body language are identity cues so players can recognize them as Kwame's helpers across stages.
- These are companion/supporting NPCs; Mohammad remains player-controlled.

## Creator-signature skyline easter egg

The Milad Tower silhouette is an intentional Iranian-creator visual joke/easter egg within the street-culture and street-style language. It is designed to evoke nostalgia, déjà vu and the pleasure of discovering a familiar visual reference. It is **not** a claim that the story takes place in Tehran; the story's geographic setting remains unnamed.


The story is narrated in first person. Cutscene narration now preserves Mohammad’s “I” voice while the camera remains third-person and the player controls Mohammad; this is a deliberate game POV combination. The source text contains an upper/lower-street inconsistency in one age-three exchange. The original dialogue is preserved; only NPC/UI labels use “rival street” rather than silently choosing one side. The age-four source explicitly says Lower Street.

## Graffiti mission (build 0.10.21)

- Three clean lower-street wall/lane surfaces each contain three separated decal cells; the source story does not establish a villa setting. Each wall is reserved by at most one active artist at a time.
- Mohammad chooses any available wall by clicking it; his decal placement is randomized within his free cell and always requires direct player input.
- Kwame and Ama independently select unreserved walls and paint concurrently with Mohammad and each other; they never claim the player's active wall or the same wall as one another.
- Finished cells remain occupied. A final overlap guard prevents painting over an existing decal; each completed G.S mark is revealed as a small die-cut sticker on the plaster.
- The current trigger supersedes the older 9-mark team gate: IRPD arrival begins immediately after Mohammad completes his third mark; NPC graffiti actions are stopped/cleared and the existing police arrival, pursuit and recovery flow follows.
- Wall reservations, bounded spray particles, the cached background, two on-screen canvases (game and cinematic overlay), one offscreen background cache, and one demand-driven RAF are reused; no parallel renderer or per-wall loop is created.
- Build 0.10.28 adds the owner-directed G.S choreography on the existing actor/render clock: 5 FPS wall-facing lookout (left 1s / forward 3s / right 1s), 8 FPS spray performance for 8s with eight directional spark beats and an orbiting hand/can, a 1s hold, a 0.6s turn back to camera, input unlock, then a 1s drifting green aerosol reveal. The back-view replacement masks the base sprite during the gesture so the artist has exactly two visible arms; the nine decals are staggered across three vertical rows to prevent visual overlap.
- Scripted NPC approach now animates a two-step gait; bicycle wheel spokes and crank rotate with the existing scene clock. Full rider knee/hip pedaling sync remains a later animation task.
- NPC wall selection evaluates up to three unreserved wall plans with seeded variation; the current wall reservation still prevents competing artists from sharing a wall.
- The winter-night pass adds cached-neighborhood grading, three streetlamp pools and the creator-signature Milad Tower silhouette; IRPD vehicle branding and same-position dizzy cooldown are visualized.
- During pursuit, Ama and Kwame flee autonomously; the player can wait at the alley while they reach safety. Captured companions are marked as safely returned to a parent/guardian, and the episode resolves only after every child is accounted for.
- G.S uses the original path-based Wildstyle SVG. Diploma Regular is not embedded: its font file and license have not been verified.

## NUGS excitement / stress / adrenaline / cardiac response engine

- Current product facade: `StressEngine 1.4.0` in `index.html`; portable core: `engine/nugs-stress-adrenaline-core.js` (API 1.1.0); optional modules connect through `engine/physiology-interop.js` (API 1.0.0). The anatomical heart SVG adapter is presentation-only and consumes the existing beat clock.
- [Portable physiology interoperability contract](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/NUGS-PHYSIOLOGY-INTEROPERABILITY-CONTRACT-001-fa.md) · [Machine-readable engine manifest](engine/physiology-engine-manifest.json).
- [Canonical engine dossier](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/NUGS-EXCITEMENT-STRESS-ADRENALINE-HEART-ENGINE-001-fa.md) · [Comparative audit and completion roadmap](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/NUGS-EXCITEMENT-STRESS-ADRENALINE-ENGINE-AUDIT-001-fa.md) · [S.S integration contract](docs/ADRENALINE-ENGINE-AND-HEART-SVG-INTEGRATION-001-fa.md).
- The pixel-heart pipeline under `m-ss/` belongs to the separate M-S.S product lineage; its source and assets are preserved in a separate [cold snapshot](https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive/tree/main/04-RECOVERED-SOURCES/MSS-ADRENALINE-HEART-PIXEL-PIPELINE-002). It is not connected to this S.S runtime.

## Stress, IRPD and impact feedback (build 0.10.18)

- Stress engine 1.3.0 uses prioritized modes (idle/running/combat/pursuit), immediate escalation and an 18-frame release debounce; bounded exponential smoothing remains delta-time based.
- Stress zones use hysteresis (danger exits below 63.7; escape exits below 30.4) so the HUD does not flicker at 33.4/66.7 while the stress value remains free to cross zones within 0..100.
- During police pursuit, the thin green `IRPD · PURSUIT` strip shows officer proximity/escort pressure. Police dispatch remains gated on the completed three-wall, nine-sticker team mission.
- Police arrival is triggered by Mohammad's 3/3 marks; the former requirement to wait for all nine team marks is superseded. NPC actions and spray effects are cleared as the police-arrival cutscene begins.
- Alley impact now records bounded rival damage and adds short hit flash/shake, pixel sparks and stylized ketchup-red droplets. Effects are capped at 48 and disposed at scene transitions; no realistic gore or player game-over.
- Stress simulation: sustained pursuit converged to 84/danger; an 8-frame input drop did not downgrade the mode/zone; recovery returned to 0/resist; alternating sprint input stayed bounded. V8 inline-script compile-only: PASS.
- Browser/mobile QA, actual frame-time/FPS/heap profiling and visual acceptance remain pending.

## Excitement & Stress Engine — reuse-first contract

- Display name: **NUGS Excitement & Stress Engine** (موتور هیجان و استرس); existing technical identifier `StressEngine 1.4.0` remains unchanged.
- Excitement/arousal, stress, adrenaline load and heart rate are dimensions/outputs of one engine; adrenaline is not a second engine.
- Extend the existing StressEngine state and vitals HUD. Blind replacement, a second engine/HUD/renderer/RAF, or rewriting without audit is prohibited by [NUGS-EXISTING-SUBSYSTEM-EXTENSION-NO-BLIND-REPLACEMENT-001](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project./blob/main/01-PROTOCOL-REGISTRY/NUGS-EXISTING-SUBSYSTEM-EXTENSION-NO-BLIND-REPLACEMENT-001-fa.md).

## Engine knowledge and recovery handoff

- Danesh domain draft: [NUGS-KNOW-EXCITEMENT-STRESS-ADRENALINE-001](https://github.com/mobinabinshun-beep/Danesh-NU-Library-Repository-NUGS/blob/main/domains/nugs-excitement-stress-adrenaline-cardiac-engine-fa.md) — UNVERIFIED / HUMAN-REVIEW-PENDING.
- Cold recovery snapshot: [NUGS-ARCHIVE-EXCITEMENT-STRESS-ADRENALINE-HEART-20261231-001](https://github.com/mobinabinshun-beep/N.U-Game-Studio-Archive/tree/main/04-RECOVERED-SOURCES/NUGS-ARCHIVE-EXCITEMENT-STRESS-ADRENALINE-HEART-20261231-001) — read-back hash verified; restore test not run.
- Pixel-heart lineage under `m-ss/` carries an MSS document identity and a separate 120-frame/RAF visual pipeline. It is not silently merged into the S.S physiology runtime; ownership and integration remain unresolved.

## NUGS Excitement & Stress Engine — canonical cross-project dossier

- The independent engine identity, search aliases, architecture, subsystem/asset boundaries and NUGS repository responsibilities are maintained in [NUGS-EXCITEMENT-STRESS-ADRENALINE-HEART-ENGINE-001 v0.1.0](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/NUGS-EXCITEMENT-STRESS-ADRENALINE-HEART-ENGINE-001-fa.md).
- S.S is the current development and test bench. The existing `StressEngine 1.4.0` facade runs on the product-neutral core; optional physiology modules attach through the host-clock bridge. Heart SVG is a presentation asset/adapter, not a second engine.
- Product-specific runtime evidence remains in [SS-ADRENALINE-HEART-INTEGRATION-001](./docs/ADRENALINE-ENGINE-AND-HEART-SVG-INTEGRATION-001-fa.md); reusable technical constraints remain in [Motor Reservoir](https://github.com/mobinabinshun-beep/NU-Motor-Reservoir-NUGS/blob/main/docs/STRESS-MONITOR-VISUAL-CONTRACT-001-fa.md).

## Stress monitor visual contract (specification 1.0.3)

- The current `StressEngine 1.4.0` facade, portable core 1.1.0 and vitals HUD are the canonical base: stress/adrenaline/zone, BPM, beat phase, ECG trace and lower tension bar already exist.
- The next visual pass is specified in [NUGS-STRESS-MONITOR-VISUAL-CONTRACT-001](https://github.com/mobinabinshun-beep/NU-Motor-Reservoir-NUGS/blob/main/docs/STRESS-MONITOR-VISUAL-CONTRACT-001-fa.md): four synchronized layers (anatomical heart, square translucent black frame with red beat pulse, BPM, top ECG trace) plus the lower loading bar.
- The red frame glow scales from faint edge-only RESIST through stronger ESCAPE to high-coverage DANGER; pulse remains synchronized to the existing beat state.
- S.S uses the owner-directed mission-scoped failure/death/Game Over contract; death is not added to story canon without an explicit source locator. Older generic no-fail statements are superseded. The generic engine may support `FATAL_CRITICAL` for a product that explicitly approves it; it is not enabled for S.S by this documentation.
- **Anatomical heart runtime:** S.S product asset [ADRENALINE-HEART-SVG-CANDIDATE-002.svg](./docs/ADRENALINE-HEART-SVG-CANDIDATE-002.svg) v2.0.1 is embedded in the single visual-adapter file [`engine/adrenaline-heart-engine.js`](./engine/adrenaline-heart-engine.js). Its artwork derives from the frozen upstream candidate in Motor Reservoir. The adapter mounts it into the existing `#vitals-heart` and maps four visual phases from the existing `StressEngine 1.4.0` beat clock; it is not a second physiology engine. Anatomical review, visual acceptance, filter-cost review and browser QA remain pending.
- **Status:** the anatomical SVG runtime adapter is now source-integrated in the S.S mainline. The existing StressEngine 1.4.0 and single HUD/RAF are reused; the monitor retains its responsive dock, stress/beat-driven red glow, BPM, beat-clock-driven ECG trace and three-zone stress/adrenaline bars. The original inline placeholder has been replaced by the embedded SVG 2.0.1.
- The frame glow reads normalized stress and beatPulse from the existing engine; heart phase and ECG dash offset read the same beatClock. The single SVG adapter adds no timer, RAF, canvas, physiology state, or parallel renderer. Existing 33.4/66.7 zone thresholds and hysteresis remain unchanged.
- The monitor remains in its dedicated dock outside the game Canvas. Desktop and mobile responsive layouts, 16:9 game frame, safe-area behavior and user zoom remain unchanged. Low-power and reduced-motion tiers hold the heart at phase P00 and suppress animated transitions. The embedded SVG is a vector illustration, not a clinically validated model; provenance/license review, anatomical review and owner visual approval remain open.
- **QA:** GitHub source read-back and V8 compile-only checks passed for the new adapter and updated game script. Browser/device visual QA, SVG filter-cost review, playtest, accessibility review, frame-time/heap benchmark and owner visual approval remain pending; do not treat the integration as final art acceptance.

## Rendering and performance boundary

Engineering acceptance is governed by [NUGS-DUAL-ENGINEERING-BOUNDARY-001 v1.0.0](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project./blob/main/01-PROTOCOL-REGISTRY/NUGS-DUAL-ENGINEERING-BOUNDARY-001-fa.md): code correctness and the measured minimum supported browser/device are both hard limits. No performance gain is claimed without comparable before/after evidence.

The game retains two coordinated on-screen canvases (game and cinematic overlay), one offscreen background cache, and one demand-driven RAF loop, the existing static background cache and bounded sprite cache. Scene transitions and episode completion dispose transient movement targets, NPC graffiti actions, spray particles, police actors/chase state and audio references. The demand scheduler now also keeps RAF alive until the home-interior sibling choreography and each graffiti mark's reveal animation have actually completed; otherwise idle scenes still release RAF and audio. Episode completion additionally suspends the vitals-panel CSS animations, clears held input state and closes the audio/RAF lifecycle. Companion detail drawing is culled before cap/glasses/gesture work when outside the viewport. Ambient cloud/bird animation is disabled on low-power and reduced-motion tiers; the static cached neighborhood remains visible. The profiling snapshot reports device tier, ambient-layer policy and viewport activity. No parallel loop, renderer or repository was introduced.

Source read-back and V8 inline-script compile-only check: PASS. Browser/mobile playthrough, frame-time, FPS and heap measurements have not been run; no measured performance improvement or final visual acceptance is claimed.

## Canonical production references


- [Strategic Operational Roadmap — v1.0.180](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md) — canonical S.S/M-S.S dossier, source/canon audit, render lifecycle, map contracts, localization, G.S graffiti and ordered S0–S10 and SI-0–SI-9 acceptance checklists. The current gate is S0-R live desktop/mobile browser evidence (roadmap section 72); no new runtime/asset batch starts before reproducible playthrough and performance measurements.
- [NPC & Graffiti Execution Specification — v1.2.12](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-NPC-GRAFFITI-EXEC-SPEC-001-fa.md)
- [Story-to-Production Traceability Matrix — v0.8.0](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-STORY-TO-GAMEPLAY-TRACEABILITY-001-fa.md)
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
- G.S choreography: IMPLEMENTED in 0.10.28 (compile/read-back pass); browser visual QA remains pending.
- Remaining animation gaps: polished full-body walk cycle, synchronized rider knees/hips/ankles, character-specific facial expressions, and animated dialogue bubbles/cinematic gestures.
- Localization: English strings are hard-coded; no approved locale catalog, RTL/LTR layout, or translated cutscenes yet.
- Age-four playable episode, age-six episode, final character sheets and Diploma Regular font verification: OPEN.


- Transfer operation ledger: [NUGS-OPS-20261231-001]( https://github.com/mobinabinshun-beep/Repository/blob/main/Operations/2026-12-31/NUGS-EXCITEMENT-STRESS-ADRENALINE-ENGINE-KNOWLEDGE-TRANSFER-001-fa.md ).
- Pixel-heart lineage remains unresolved: pipeline document ID `MSS-ADRENALINE-HEART-PIXEL-PIPELINE-002`; source SVG assets are not integrated into the S.S physiology runtime and were excluded from the cold snapshot pending ownership and single-clock compatibility review.


## Story-to-player experience audit (2026-12-31)

- 18/18 story beats have source locators; this is traceability, not 18 playable missions.
- Current runtime has five scene entries; EP04 age-four empty-lot gameplay is nested within scene index 3. Scene IDs, stable visual profiles and physical NPC depth remain planned extensions; EP06 age-six is not yet playable.
- Estimated playable story coverage is about 45%; estimated professional readiness is about 43/100. These are engineering estimates, not browser-test results.
- The free-roam movement currently permits passing through people and props; valid walkable/collision maps and interaction QA remain open.
- Graffiti wall labels now use “lower-street wall” rather than asserting an unverified villa setting.
- Full findings and operational checklists: [Story-to-Production Traceability Matrix v0.8.0](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-STORY-TO-GAMEPLAY-TRACEABILITY-001-fa.md).


## Operational references — canonical production dossier

- [Strategic operational roadmap v1.0.180](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md) — the single canonical staged plan for S.S and M-S.S; current gate: S0-R live browser/device baseline, per section 72.
- [Current baseline audit v1.0.29](https://github.com/mobinabinshun-beep/Documentation/blob/main/01-REGISTERS/SS-MSS-BASELINE-AUDIT-20261231-001-fa.md) — source SHAs, canon and visual references, governance rules, and S0-R acceptance checklist.
- [Art, animation and VFX quality strategy](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md#67-%D9%BE%D8%B1%D9%88%D9%86%D8%AF%D9%87-%D8%B1%D8%A7%D9%87%D8%A8%D8%B1%D8%AF%DB%8C-%D8%A7%D8%B1%D8%AA%D9%82%D8%A7%DB%8C-%DA%A9%DB%8C%D9%81%DB%8C%D8%AA-%DA%AF%D8%B1%D8%A7%D9%81%DB%8C%DA%A9%DB%8C-%D8%A7%D9%86%DB%8C%D9%85%DB%8C%D8%B4%D9%86-%D9%88-vfx--ss) — compact cartoon graffiti dust, fixed-length articulated arm rig, animation bible, VFX budgets and staged acceptance checks.
- [S.S cinematic story execution](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-CINEMATIC-STORY-EXECUTION-002-fa.md) — scene-by-scene staging and playable objectives.
- [Story-to-gameplay traceability](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-STORY-TO-GAMEPLAY-TRACEABILITY-001-fa.md) — canonical story locators and implementation coverage.


## Latest implementation batch — 0.10.31

- Kwame: dark-skinned African boy, round head, close-cropped hair, white vest, blue jeans and fine gold chain.
- Ama remains Kwame's cousin per the story.
- Graffiti-scene IRPD patrol sedan redesigned with full-length pistachio-green stripe, IRPD marking and California-inspired silhouette.
- Two adult officer profiles (woman/man); one is randomly selected per chase. Pistachio uniform and adaptive target reassessment/movement added.
- Source read-back and V8 compile-only passed for the 0.10.29 batch. Browser visual QA and performance benchmarks remain pending.
- A1: replaced the graffiti steam/wisp strokes and soft elliptical cloud with a compact, fixed-grid pixel-cluster paint puff; no new assets, timers, particles, renderer or RAF were added. The existing reveal timing and scene lifecycle remain in use.
- Build/profile metadata updated to 0.10.31. Runtime read-back confirms the old wisp paths are absent; browser visual QA, V8 compile validation and performance benchmarks for 0.10.31 remain pending.


### Latest implementation — 0.10.33
- Graffiti completion trigger corrected: immediately after Mohammad's third completed wall mark, graffiti mode closes, NPC graffiti actions and spray effects are cleared, and the police arrival cutscene begins.
- The former nine-mark team-completion gate (3 Mohammad + 3 Kwame + 3 Ama) no longer delays police arrival. The existing police chase and recovery flow remains the follow-on gameplay.
- Runtime commit: `c5fbcdf208ac4d872d5beb51f23507e05e8350d0`.
- Browser gameplay/visual QA remains pending; source-level checks and GitHub readback are not a substitute for a live playthrough.


## Execution path governance — Roadmap 1.0.180

- The canonical staged execution method, P0–P9 discovery-to-acceptance cycle, G0–G9 quality gates, S0–S11 S.S milestones and reusable checklists are maintained in the [Strategic Operational Roadmap, section 70](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md#70-نظام-هدایت-مسیر-کشف-مرحله‌ای-و-کنترل-توسعه--execution-path-governance).
- Current authorized next step: complete S0-R live browser/device evidence; static evidence freeze is recorded in roadmap section 72. Browser QA and performance validation remain pending.


## S0 evidence freeze — Roadmap 1.0.180

- Static source/canon audit and V8 compile-only checks are recorded in [roadmap section 72](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md#72-تثبیت-شواهد-s0-و-خط-مبنای-واقعی-محصول--2026-12-31).
- [Execution control dossier v1.0.1](https://github.com/mobinabinshun-beep/Documentation/blob/main/01-REGISTERS/SS-MSS-EXECUTION-CONTROL-20261231-001-fa.md) and [baseline audit v1.0.29](https://github.com/mobinabinshun-beep/Documentation/blob/main/01-REGISTERS/SS-MSS-BASELINE-AUDIT-20261231-001-fa.md) track the open gate.
- Live desktop/mobile playthrough, performance profiling, human test and owner acceptance are NOT RUN / NOT MEASURED. Runtime and assets were not changed in the evidence batch.


## Latest playable story implementation — 0.10.33 · EP03-B01

- The opening collision now ends before the player-controlled introduction. Mohammad visibly stumbles/falls; Kwame stops while the three green-clad companions ride on.
- After the opening, approach Kwame by clicking the street or using WASD/arrow keys. Click Kwame or move close and press **E / Space** to complete the introduction.
- The introduction is no longer narrated twice. Kwame departs during the final line; the next playable story beat begins with his later return and the ball.
- Canon/implementation record: [Roadmap section 73](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md#73-اجرای-مرحله-اول-از-روی-canon--ep03-b01--2026-12-31) · [Screenplay SC00 v1.0.4](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-CINEMATIC-STORY-EXECUTION-002-fa.md) · [Traceability v0.9.5](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-STORY-TO-GAMEPLAY-TRACEABILITY-001-fa.md#22-تطبیق-و-پیادهسازی-مرحله-اول--ep03-b01--2026-12-31).
- V8 compile-only: PASS. Browser/device playthrough and measured performance: pending.
- [Play the current S.S build](https://mobinabinshun-beep.github.io/S.S/).


## Latest mission-failure implementation — 0.10.34 · SS-FAILURE-001

- Police capture during the age-five graffiti chase now ends the attempt with GAME OVER if the player does not complete the break-free action before the officer reaches the patrol car.
- RETRY restores the checkpoint saved at the start of the police chase; RESTART STORY clears the checkpoint.
- The existing StressEngine damage state now has a 100-damage terminal path. A live collision/hazard caller is still pending; no damage-based death gameplay is claimed yet.
- [Roadmap §74 — mission failure and Game Over](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md#74-شکست-مأموریت-game-over-و-بازیابی-checkpoint--ss-failure-001--2026-12-31) and [story traceability §23](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-STORY-TO-GAMEPLAY-TRACEABILITY-001-fa.md#23-شکست-تعقیب-پلیس-game-over-و-retry--ep05-failure-001) record the implementation and QA checklist.
- V8 compile-only and static invariants: PASS. Browser/device playthrough, storage recovery, owner acceptance and performance benchmarks: pending.
- Runtime commit: `359a5220c1dccf7b5721fdd9ec7d7cade5a429f7`.


## Latest playable story implementation — 0.10.36 · EP03-B02

- After the alley chase, the children catch their breath instead of cutting directly to the home scene.
- Ball play is now interactive: follow the moving ball and return three passes to Kwame using click-to-move plus click/E/Space.
- The three-pass count and ball waypoints are gameplay adaptation, not claims about exact canon details; the story's "play until sunset" beat remains intact.
- The ball uses the existing update loop. No extra RAF, timer, renderer, or subsystem was added.
- Canon/implementation record: [Roadmap §77](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md#77-اجرای-مرحله-دوم-از-روی-canon--ep03-b02-فرار-و-بازی-توپ--2026-12-31) · [Traceability §24](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-STORY-TO-GAMEPLAY-TRACEABILITY-001-fa.md#24-اجرای-مرحله-دوم--ep03-b02--بازگشت-kwame-فرار-نفسگیری-و-بازی-توپ) · [Screenplay SC01 §10.9](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-CINEMATIC-STORY-EXECUTION-002-fa.md).
- V8 compile-only and static invariants: PASS. Browser/device playthrough, performance benchmark and owner acceptance: pending.
- Runtime commit: 857515195305416bfeacbbe47da7d41ff3a4e1b8.
- [Play S.S — test EP03-B01 and EP03-B02](https://mobinabinshun-beep.github.io/S.S/).


## Current source reconciliation — 2027-01-01

- Current release record: S.S Build 0.10.47; portable core 1.1.0 and host-clock interop bridge 1.0.0 are integrated.
- The current canonical plan is Documentation / MSS-STRATEGIC-OPERATIONAL-ROADMAP-001 v1.0.200. The current evidence ledger is SS-MSS-BASELINE-AUDIT-20261231-001 v1.0.41.
- S.S remains the childhood game in this repository root. Adult M-S.S remains the separate product in m-ss/; the two products share narrative continuity, not runtime, age-specific assets or gameplay loops.
- Both products already support mouse click-to-move to a walkable point. Keyboard and touch controls remain available.
- The five S.S scene entries are not five complete story episodes. Age-six club invitation remains a documented future story beat.
- Browser/device playthrough, human visual acceptance and measured FPS/frame-time/heap remain pending; no performance improvement is claimed by this documentation reconciliation.


## Stress & Adrenaline runtime — 2027-01-01

- Runtime: StressEngine 1.4.0 in the existing index.html state/clock; no parallel physiology engine or renderer.
- Inputs: threat, physical load, social pressure, play excitement, impact and background fatigue.
- Outputs: stress zone, adrenaline, heart-rate simulation, sustained strain, focus, control and combined gameplay performance; reduced control slightly reduces player movement speed.
- Player-facing HUD: one Stress & Adrenaline monitor and a simple performance bar. Respiration/energy calculations remain background support values.
- Existing RESIST / ESCAPE / DANGER thresholds and mission-ending rules are unchanged. All new performance values are gameplay abstractions, not medical measurements.
- Automated checks: tests/stress-engine.test.cjs; .github/workflows/runtime-validation.yml.
- Runtime source commit: bd071c00a9a10b9ad9727154e160f1b82c2cbce6. Latest validation run: 53050364317 on commit bd071c00a9a10b9ad9727154e160f1b82c2cbce6 (CI PASS).
- [S.S engine integration contract](docs/ADRENALINE-ENGINE-AND-HEART-SVG-INTEGRATION-001-fa.md).


## Historical opening cinematic refinement — EP03-B01 · Build 0.10.47

- Refined the first bicycle-impact sequence: precise swept collision window, bounded recoil, eased fall and get-up motion.
- Kwame's help pose now has a timed reaching gesture; his bicycle is parked beside him instead of remaining under his body.
- Bicycle pedal cadence follows each companion's movement speed.
- Existing canvas, renderer, RAF, clock and cache are reused; no parallel runtime was added.
- Source commit: `4ef4a75ee09f66cdd341da9faddce61eb41f62f0`; `index.html` blob SHA: `7095cb1a23abf499ccf8397bf474cbc36fec4be8`.
- Story/acceptance record: [Traceability §29](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-STORY-TO-GAMEPLAY-TRACEABILITY-001-fa.md); [baseline §15](https://github.com/mobinabinshun-beep/Documentation/blob/main/01-REGISTERS/SS-MSS-BASELINE-AUDIT-20261231-001-fa.md); [execution control §22](https://github.com/mobinabinshun-beep/Documentation/blob/main/01-REGISTERS/SS-MSS-EXECUTION-CONTROL-20261231-001-fa.md).
- Automated runtime validation PASS: run `53067244691`; GitHub Pages deployment PASS: run `53067243547`.
- Browser/device visual acceptance and measured FPS/performance remain pending; no measured performance improvement is claimed.


## Latest owner correction — Build 0.10.61

- Kwame's bicycle is repositioned so his seated pelvis aligns with the saddle; standing/dismounted pose offsets away from the saddle. Regression diagnostics cover both states.
- Cutscenes advance on their existing automatic dialogue clock. Click/tap/Space/E no longer skips dialogue or forces the handoff; story interaction to start a cutscene remains available.
- The shared NUGS transition signature is a soft dark blink (eased fade-out, brief dark hold, eased fade-in) for Gameplay ↔ Cinematic handoffs. No parallel renderer, RAF or scheduler is introduced.
- Graphic-animation backlog A1–A5 is recorded in screenplay §10.13.7: bicycle rig, mount/dismount keyframes, walk/run and facial/gesture polish, pixel-art impact/wheel details, and device QA/benchmark.
- Runtime commit: `3695ed66b519e58f5fb39190c68725023c1519e4`; regression commit: `ef98fa8b39e368d4f6eac97934c1f4dfa9cc818d`. CI/Pages and human visual/touch QA pending.
- [Owner correction §10.13.7](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-CINEMATIC-STORY-EXECUTION-002-fa.md#10137-اصلاح-مالک--نشستن-دقیق-روی-زین-handoff-بدون-کلیک-و-امضای-پلک-nugs-build-01061).


## Latest owner correction — Build 0.10.62

- Active dialogue speaker now drives the matching actor's gesture and mouth beat; non-speakers remain in listening poses.
- Ryder and Smoke decelerate in response to Kwame's brake cue and only enter the argument after both have stopped. Their bicycle/actor footprints are spaced to prevent silhouette and wheel/head overlap.
- The opening cast (Mohammad, Kwame, Sweet, Ryder, Smoke) is rendered by ground-anchor depth: smaller Y is farther back, larger Y is foreground. Actor+bicycle render as one owned group.
- Diagnostics expose rider position, braking, stop cause, active speaker and depth order. Browser regression covers these assertions.
- Runtime commit: `9cdd6bf012a36c3055dbfdf66621e11c91dacc64`; regression commit: `3c76b24d12ac39efc5bdbce9d7c69a1bd4117bd0`.
- Shared NUGS contract: [Visual Layering & Motion Loops §15](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project./blob/main/01-PROTOCOL-REGISTRY/NUGS-VISUAL-LAYERING-AND-MOTION-LOOPS-001-fa.md#15-هویت-مستقل-اشیا-عدم‌تداخل-و-عمق-فضایی-قابل‌اعتماد).
- Full multi-scene footprint collision/pathfinding remains a broader engineering rollout; no claim is made that every NUGS project has already implemented it.


- Pages deployment run `53102229489` (#881): **PASS** for mainline `d4df4bcd3a1eb020bc91af36da0af3d61b3f3031`. Runtime browser validation #228/#229 was still in progress at last read-back; human visual/touch QA remains pending.

- Final choreography pacing refinement: runtime commit `9cdd6bf012a36c3055dbfdf66621e11c91dacc64` synchronizes companion roll-in/deceleration with Kwame's approach and braking cue; fresh runtime validation pending.


## Focused opening corrections — Build 0.10.63
- Sweet's pass now hands control directly to gameplay after the soft blink; approaching the glint triggers the next beat automatically, without a click-to-advance gate.
- Kwame's mount interpolation is anchored to the bicycle seat rather than the wheel area.
- Sweet, Ryder and Smoke's existing visual identity profiles are frozen without changing their established palette, cap, glasses, build or role markers.
- Runtime commit: `feb5e6a0a7be62ac3343a1a3ea47085533cb3597`.
- The canonical story and NUGS protocol receive additive clarifications; prior sections remain intact.


## Dialogue and cinematic controls — Build 0.10.64

- **NEXT LINE:** tap/click the dialogue panel or use Space / Enter / E. If the current line is still revealing, the first activation completes that line; the next activation advances.
- **SKIP SCENE:** skips only the current cutscene and invokes its original continuation/transition once. It does not auto-complete the next gameplay objective.
- **SPEED 1× / 2×:** accelerates dialogue reveal, dwell, actor choreography and the active transition together. Every new cutscene resets to 1×.
- Keyboard shortcuts: Space/Enter/E = next line; S/Escape = skip scene; F = toggle 2×. Player movement remains locked during cutscenes; autoplay remains available without interaction.
- Initial runtime: dcb64c27ad622958741ad96275066d7f3c95cd92; latest runtime visibility-sync fix: 84bd341772954cf435447e3beb9fbe551e9f3063; latest browser regression: 6a01c8d319d2c704962720c2dcd06aebe41a7c64.
- Story dossier: [§10.13.10](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-CINEMATIC-STORY-EXECUTION-002-fa.md#101310-کنترل-اختیاری-دیالوگ-و-شتاب-کاتسین-build-01064).
- Shared NUGS contract: [Visual Layering & Motion Loops §17](https://github.com/mobinabinshun-beep/Repository-of-protocols-principles-norms-manifestos-and-rules-for-the-Game-N.U-Studio-project./blob/main/01-PROTOCOL-REGISTRY/NUGS-VISUAL-LAYERING-AND-MOTION-LOOPS-001-fa.md#17-قرارداد-کنترل-دیالوگ-skip-کاتسین-و-شتاب-timeline).
- GitHub Actions #246 (53111219836) PASS: syntax, engine/interop, desktop/mobile, low-power pacing, full opening sequence, NEXT/SKIP/SPEED 2×, 1× reset on the next cutscene and 2× blink-transition carry. Pages deployment confirmation and human visual/touch QA remain pending.

- Operation dossier: [SS-DIALOGUE-CUTSCENE-CONTROLS-01064-OWNER-DIRECTIVE](https://github.com/mobinabinshun-beep/Repository/blob/main/Operations/2027-01-01/SS-DIALOGUE-CUTSCENE-CONTROLS-01064-OWNER-DIRECTIVE-fa.md). CI runs #236/#237 failed on test mismatches; #239/#240 are the active revalidation snapshots at the time of this record.
