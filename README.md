# S.S — Street Stars: Playable Episode Prototype

**Build:** 0.9.9 · **Status:** Story-driven playable slice / cached pixel-art neighborhood pass / bounded render cost / direct object interaction / custom G.S vector graffiti  
**IP:** N.U · **Source episode:** S.S 1 C *** — STREET STARS: Childhood Origins

A self-contained browser game prototype for the N.U team to experience the core promise of S.S: friendship, neighborhood exploration, playful trouble, cooperation, and growing up together.

## Strategic development reference

The canonical, versioned development plan, rendering/performance gates, source audit, art direction, story/map roadmap, localization plan, and phase checklists are maintained in [Documentation — MSS-STRATEGIC-OPERATIONAL-ROADMAP-001 (v1.0.89)](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md). Follow that document before making cross-product changes. S.S childhood and M-S.S adult remain separate executable experiences; M-S.S code belongs in `m-ss/`.

## Play

Open `index.html` in a modern desktop or mobile browser. No install, build tools, external runtime dependencies, or network access are required; the reusable SVG art ships in `assets/`.

- **Move:** WASD or arrow keys
- **Interact / action:** Space or E
- **Sprint:** Shift
- **Pause / resume:** P or the on-screen pause button
- **Sound:** M or the on-screen sound toggle
- **Touch:** on-screen directional and action buttons

## M-S.S — separate adult-Mohammad game

The adult-Mohammad arcade beat-'em-up now lives in its own product folder in this same repository. It is not mixed into the childhood S.S prototype above.

- **Play M-S.S:** [M-S.S browser prototype](./m-ss/)
- **Product details and controls:** [m-ss/README.md](./m-ss/README.md)
- **Product ID:** `NUGS-GAME-MSS-001`

Both experiences share the character's narrative continuity, but keep separate game loops, art direction, age portrayal, and executable entry points. The M-S.S character art is currently provisional and awaits owner review.

## Prototype episode

This five-chapter playable slice follows the childhood-origin sequence from the first bicycle encounter through the winter G.S wall-painting scene. The current playable slice ends at the winter age-five wall-painting scene; the canonical age-six neighborhood-club event remains a planned continuation, not a deleted story beat. Story beats are presented in short, click/keyboard-advanceable cutscenes between direct movement and interaction missions.

The game treats the protagonists as very young children. The playable verbs emphasize movement, curiosity, cooperation, play, and evasion—not adult-style fighting. Later story beats involving training or more serious conflict are intentionally not represented as combat in this first build.

## Why this prototype is more than a story recap

- Player agency in exploring the neighborhood.
- A small skill loop: movement, interaction, timing, and cooperation.
- A readable beginning, middle, and ending.
- An original street-culture visual language built from procedural shapes and lettering.
- A playable test for the team to evaluate before committing to a larger production.

## Scope and limitations

This is a **vertical-slice prototype**, not a complete commercial game, finished art package, full adaptation, or final representation of all S.S canon. Character and location presentation is deliberately provisional. The source episode and approved N.U records remain authoritative. Any additions in this build are prototype inventions and must be reviewed before canon adoption.

No third-party game assets, logos, music, or franchise-specific designs are used. The prototype uses original procedural visuals and simple synthesized sound effects.

## Latest visual composition repair (0.8.4)

- Removed the mixed Los Angeles / Tehran / Miami skyline: the story source does not establish a real-world city, so the background now uses one coherent fictional residential neighborhood without an unsupported landmark.
- Rebuilt all five chapter backdrops as distinct, self-consistent spaces: residential street corner, converging alley, single family-shop frontage, enclosed neighborhood play lot, and winter masonry wall.
- Removed the full-screen generic detail SVG from the shared chapter composite; its bench, bollards, drains and other props were being painted over unrelated scene architecture and creating visual contradictions. The existing background cache remains the sole static-scene cache.
- Kept the Canvas renderer, actor drawing, input, missions, story beats, and asset loading model; no second rendering path or scene runtime was introduced.
- Source and asset writes are recorded in the canonical roadmap. Browser screenshot review and device QA remain required before visual acceptance.

- Added a reusable, original pixel-art neighborhood detail layer with street lamps, planted boxes, sidewalk drainage, street furniture, bollards and pavement details; it is baked into the existing static background cache once per scene.
- Added viewport culling for character and bicycle drawing so off-canvas actors skip sprite, shadow and label work.
- Added page-teardown cleanup for the active animation frame, transient input state and Web Audio context; pagehide leaves the game visibly paused for safe BFCache restoration, and pause also releases audio and held inputs.
- Preserved the existing Canvas renderer, background/sprite caches, point-and-click movement, keyboard/touch controls, five canonical story chapters and single mainline runtime.
- GitHub source read-back passed. Live browser/device QA, visual inspection, performance profiling and memory measurements have not yet been run; no FPS or memory improvement is claimed.

## Latest repair and polish pass (0.8.2)

- Fixed the startup-breaking missing `bindPointAndClick()` function. The undefined function call previously threw during script initialization before the Start button handler and initial scene draw could be registered.
- Restored pointer/touch hit-testing on the existing Canvas, screen-to-virtual-canvas coordinate mapping, click-to-walk approach positioning, automatic interaction on arrival, and click-to-advance cutscenes.
- Corrected the HUD star denominator to five playable objectives.
- Kept the existing Canvas renderer, background cache, sprite cache, and main game loop; no parallel input or rendering system was added.
- V8 compile-only and source read-back checks passed. Live browser/device QA and performance profiling remain pending.

## Previous polish pass (0.8.1)

- Increased Mohammad's relative sprite scale and added gradual age progression across the story chapters.
- Anchored the bottom of Mohammad's sprite to the ground baseline so his feet and contact shadow align; removed the visible floating gap while walking and idling.
- Renamed the family shop to **The Neighborhood Store (TNS)** in the storefront and mission objective.
- Gave the lower-street / lower-alley children a distinct fictional streetwear identity using a coordinated palette, caps, bandanas, loose clothing, and small accessories.
- Preserved the existing Canvas loop, cached sprite poses, static background cache, point-and-click navigation, keyboard and touch controls.
- JavaScript V8 compile-only and static read-back checks passed; browser/device QA, visual owner review, and performance profiling remain pending.

## Previous polish pass (0.8.0)

- Made visible people and key objects clickable, with walk-to interaction and non-blocking free-roam movement.
- Added neighborhood children to the alley scene and person/object inspection interactions.
- Clarified that this playable slice ends at age five; the age-six neighborhood-club event remains canonical and is deferred to a later episode.
- Replaced the wall lettering with original green G.S graffiti art, baked into the static scene cache, and added green face-covering bandanas to the three riders.
- Kept the existing click-to-walk, keyboard/touch controls, background cache and pixel-art sprite cache.
- Added two cached pixel-art gait poses so Mohammad visibly walks when moving.
- The three cyclists leave Kwame during the opening cutscene and reset correctly on replay.
- JavaScript V8 compile-only and static acceptance checks passed; browser/device QA and performance profiling remain pending.

## Previous polish pass (0.6.0)

- Story transition timers now advance only inside the active game loop; pausing or hiding the page suspends them, preventing chapter changes while the player is away and avoiding background timer work.
- Repositioned Ama into the actual family-shop frontage so the objective marker, character, and interaction target agree.
- Added subtle, low-cost motion to the three green-shirt cyclists in the opening street scene.
- Existing static map caching, cached pixel-art sprites, pause-on-hidden behavior, and click-to-walk mission interaction remain in place.
- Browser/device QA and performance profiling are still pending.

## Latest polish pass (0.4.0)

- Replaced repeatedly rasterized vector people with crisp, cached pixel-art character sprites; each unique outfit/skin/hair combination is rasterized once and reused.
- Kept nearest-neighbor scaling for sharp pixel edges and retained the existing static-scene background cache; the title, pause, and hidden-page lifecycle still avoid a continuous background loop.
- Browser/device QA and performance profiling have not yet been run; this is a playable visual iteration, not final approved character art.

## Previous polish pass (0.2.0)

- Refined the presentation frame, title panel, HUD, and responsive touch controls.
- Added a warmer layered afternoon sky, sun and cloud shapes, richer street detailing, and more dimensional character rendering.
- Added subtle character idle motion, chapter transition fades, and lightweight synthesized reward/transition tones.
- Added visible sound and pause controls; keyboard shortcuts remain available.
- All visuals and sound remain procedural/original. This is still a prototype: browser/device QA, full playtesting, and owner art review are pending.

## Team evaluation

Please evaluate:
- Does the neighborhood feel like a place worth spending time in?
- Is the interaction loop enjoyable without relying on combat?
- Does play add something to the existing story?
- Are Mohammad and Kwame's ages, behavior, and relationship credible?
- Which mechanics should be expanded, removed, or tested next?

## Run locally

Double-click `index.html`, or serve the repository with any static file server. **Online play (GitHub Pages):** NUGS has confirmed that the project Pages site is active. Try [S.S online](https://mobinabinshun-beep.github.io/S.S/). If the page does not load, check the repository's Settings → Pages for the published URL and deployment status; this chat has not independently verified the live deployment.

## Credits and source

Story basis: [S.S 1 C *** — STREET STARS: Childhood Origins](https://medium.com/@The.World.of.Xbinshun.TWoXbi/s-s-1-c-street-stars-421fba9bd9aa)

Owner-provided direction in this project conversation: **Mehraban (Binam Binshun)** authorizes the episode to be adapted under repository rules, with NUGS accompanying the process, provided the result remains story-faithful and offers an engaging experience beyond simply retelling the story.

## Next production gates

1. Team playtest and written feedback.
2. Source/canon and character-design review by the S.S/N.U owners.
3. NUGS technical/art review.
4. Agree the next vertical slice based on evidence from this build.
5. Only then scope the full campaign, production team, engine, schedule, and budget.

## Current S.S controls

- Point & click: click a character or mission object directly to approach and interact; click walkable street space to move.
- Story scenes: click the canvas or press E / Space to advance dialogue.
- Keyboard: WASD / arrow keys, E / Space to interact, Shift to run, P to pause.
- Touch controls remain available on supported mobile layouts.

The current five-chapter build includes direct hit-testing for story subjects, ground-aligned pixel-art characters, contact shadows, mission-object cues, cached walking poses, and a cinematic dialogue layer. The family shop is named The Neighborhood Store (TNS); the lower-street children have a distinct fictional streetwear palette and silhouette. Manual browser/device QA, profiling, and owner visual approval remain pending.


## Character, story and graffiti repair (0.8.5)

- Connected the shoulder/sleeve silhouette to the upper arms in the cached pixel sprite so gait changes do not create a visibly detached shoulder/arm.
- Raised the default walking speed from 2.55 to 3.65 virtual pixels per frame; sprint remains bounded.
- Clarified the TNS family roles: Auntie owns the TNS shop; Ama is her daughter and Kwame’s cousin. Kwame’s visual outfit remains consistent across scenes.
- Replaced the generic brick wall scene with clean white villa plaster, gates and restrained architectural trim.
- Removed the click-to-complete graffiti shortcut. The player activates spray mode and places three separate marks on the wall; each click creates green paint lettering and a bounded spray-particle burst. Marks are drawn dynamically without rebuilding the static background cache.
- Expanded the chapter timeline and cutscenes to include home hospitality/night, next-morning TNS visit, the quiet alley and snack, lower-street confrontation, calling the green-shirt friends, first-aid supplies, repayment at TNS, bandanas/spray handoff, police lights and dispersal, safe courtyard, neighborhood morning, Auntie’s club invitation, and registration/card ending.
- Added story-time labels to the HUD (summer afternoon/evening, sunset-to-morning, daytime, winter night).
- Preserved the existing Canvas renderer, one static background cache, cached character sprites, single RAF loop, and mainline main branch. No second renderer, runtime, repository, or asset pipeline was added.
- V8 JavaScript compile-only and GitHub source write/read-back checks passed. Live browser playthrough, shoulder animation visual check, full story-state verification, mobile screenshots, performance profiling, and FPS/memory measurements remain pending. No claim of visual acceptance or measured performance improvement is made.


### Environment continuity follow-up (0.8.5)

- Split the family-home dinner into its own cached interior composition, then transition to the separate TNS storefront the following morning.
- Replaced the generic fenced-lot background in the help sequence with a residential alley and the Grove Street front steps where the three green-shirt friends gather.
- Added alternating red/blue police-light sweeps after the third player-placed graffiti mark.
- Source syntax check passed. The hosted Pages URL could not be independently opened by the available browser checker during this pass; deployment visibility and real-device screenshots remain pending.

- Final scene continuity pass: the three green-shirt cyclists are now visibly waiting together on the Grove Street front steps during the help sequence.


### Render/update separation follow-up

- Moved spray-particle simulation out of the draw function into the existing main-loop update step. Extra redraws and paused/manual draws no longer advance particle lifetime.
- Particle motion and lifetime now scale with frame delta; scene-local spray effects are cleared when leaving the graffiti scene.
- Kept the single Canvas renderer, existing caches, and one RAF loop. V8 syntax check passed; real-device profiling and visual verification remain pending.
- Source commit: 0c0e956e3ef8d72ce3ddbb26460dc0328bee70a1.

## Character wardrobe and neighborhood art direction

- Mohammad: fitted green/navy tee with eight-pocket tactical cargos as the everyday look; winter black hoodie and plain black beanie (no pom-pom or dangling trim).
- Kwame: white tank and blue denim for summer; green hoodie and green denim for winter. His open home wardrobe visibly stores both blue and green jeans.
- Ama: playful separate look; winter cropped fabric jacket with hat, scarf, gloves and boots. Kwame’s mother and Auntie have distinct, stylish African-print/headwrap designs.
- Kwame’s three green-shirt friends use differentiated streetwear silhouettes; lower-street children retain varied everyday outfits.
- Losantus Lorestan combines a warm pastel Miami/Vice City atmosphere with local residential textures and a distant Tehran Milad Tower silhouette. Neighborhood graffiti details are baked into the existing static scene cache; the playable white-villa graffiti wall remains clear.
- Source syntax check passed. Visual approval, real browser screenshots and low-end device profiling remain pending.
- Canonical specification: [Documentation §26](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md).



### Render/update timer separation (0.8.5)

- HUD message lifetime and scene fade progression now advance in the main update loop, not inside draw.
- Extra/manual redraws no longer shorten messages or advance scene transitions.
- Single Canvas, single RAF loop and existing background cache retained; V8 syntax check passed.
- Browser visual QA, pause/resume checks and low-end device profiling remain pending.
- Source commit: 876c3715a0129019d3667bddd469b483deffcb61.
- Canonical specification: [Documentation — render timer separation](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md).


### Canon-first story pass and presentation refresh (0.8.6)

**Source hierarchy:** the published S.S story and approved N.U references define events, chronology, ages, relationships, dialogue and places. Owner-provided notes are complementary: they clarify unspecified details and set production priorities, but do not silently override explicit canon. Conflicts are recorded and resolved in favor of the published story until the source itself is formally revised.

- Corrected the progression: age-three first meeting / ball chase / family meal / next-day TNS incident and alley conflict; age-five winter graffiti night and next-day police visit; age-six club advertisement, Ama's fence conversation and next-day registration.
- Corrected TNS roles: Ama is Kwame's cousin and works at her aunt's store; Kwame's mother belongs in the home scene; the aunt's club suggestion belongs to the later age-six passage.
- Corrected the upper-street confrontation and the first-aid sequence: Mohammad fetches the boys from the front steps, buys bandages/gauze/water while Kwame hides outside, and Ama dresses the injury; Kwame pays for the supplies and the pack.
- The graffiti objective requires one mark in each of three separate wall sections. The art uses original abstract marks rather than inventing a canon slogan or lettering.
- The alley rescue now has a playable objective: Mohammad must reach the three friends waiting on the front steps before the rescue/first-aid sequence continues.
- Refined responsive HUD hierarchy, canvas framing, spacing, and mobile/tablet breakpoints.
- V8 inline-script syntax validation passed after each code pass. This does not substitute for browser visual QA.
- Remaining story gaps: playable age-four empty-lot / ball-and-bicycle conflict; playable police escape; separate age-six store-ad and fence/sandwich environments; real browser, touch, pause/resume and low-end-device QA remain open.
- Latest source commit: `e82a412a348ba70f90a3c44861e293ce21dcf96e` (preceded by `f51584caf7627ce98d197a2fab5a800242c93566`, `9e07d8bef2b67f1301102813e25ebe39e6a26384` and `2f4946498a60ed12fc299d38fe13c69c515144d8`).
- Canonical roadmap, version 1.0.47: [Canon-first story and 0.8.6 implementation record](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md).
- Canonical documentation commit: `3a198fdbaac7f83d1aca15df4968faf0f0d90ca0` (roadmap 1.0.48).


### Historical completion-roadmap milestone (recorded against v1.0.54)

- Added the measurable definition of 100% acceptance, phase gates from baseline through release, story traceability for ages 3/4/5/6, technical/art/product acceptance criteria, prioritized backlog, and the mandatory one-change-at-a-time verification cycle.
- This is an execution roadmap, not a claim that the game is complete. Browser/device QA, visual approval, performance profiling, full playthrough and live deployment remain unverified until evidence is recorded.
- Canonical plan: [Strategic Operational Roadmap v1.0.56](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md).


### S.S cinematic, cast and graffiti pass (0.8.7)

- Separated dialogue/cinematic presentation onto its own canvas; story lines now type in and auto-advance, while click/Space can finish or skip the current line.
- Removed fixed scene timer scheduling for the first two story transitions; transitions now follow cutscene/state completion.
- Refined scene-specific cast and wardrobe variation: Grove friends are not permanently present or all dressed green.
- Added an animated graffiti state machine with turn/spray/look/reveal phases; Mohammad, Kwame and Ama take turns across the three wall marks. Police lights, car entrance and a basic player-controlled escape objective follow the third mark.
- Strengthened the Milad Tower skyline silhouette and added low-cost ambient cloud/bird motion; shared idle/look/spray loop helpers introduced.
- V8 syntax and source read-back passed. Real browser, mobile, visual, performance and deployment verification remain NOT RUN / NOT VERIFIED.
- Historical milestone reference (originally recorded as v1.0.54); the current canonical roadmap is [v1.0.59 — S.S calibration and production rules](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md).
- QA tracking: [Manual Testing issue #42](https://github.com/mobinabinshun-beep/Manual-Testing-and-Reporting-Log/issues/42).


### S.S rendering lifecycle pass (0.8.8)

- Added adaptive draw cadence: standard devices render at up to 60 FPS during active play and 30 FPS while idle; low-power devices use a 30 FPS active / 20 FPS idle draw budget based on available hardware hints.
- Cinematic dialogue now redraws only when its visible text or line state changes; the gameplay canvas and dialogue canvas remain separate.
- The ambient cloud/bird layer respects the operating system's reduced-motion preference.
- Police flash state is released when the escape objective completes, preventing a permanent high-frequency visual effect in the remaining scene.
- Existing Canvas renderer, static background cache and single animation loop remain the only rendering path. Simulation callbacks still follow requestAnimationFrame; this pass throttles raster drawing, not the simulation tick.
- V8 inline-script syntax validation and GitHub source read-back passed. Browser/device QA, frame-time profiling, memory profiling and live deployment verification remain NOT RUN / NOT VERIFIED.
- Latest source commit: `d6743bff1e0b0dfd6c7ccb41d70056c999361de1`; `index.html` blob: `dcd7c456ea11a205de500dea6e9a8d322502d913`.
- Canonical roadmap v1.0.55: [Strategic Operational Roadmap](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md).
- QA tracking: [Manual Testing issue #42](https://github.com/mobinabinshun-beep/Manual-Testing-and-Reporting-Log/issues/42).


### S.S playable neighborhood chase (0.8.9)

- The ball sequence now transitions into an actual player-controlled escape mission instead of describing the chase only in dialogue.
- Three pursuers follow Mohammad through the alley/garden route; the player must reach the marked exit at the right side of the scene to complete the sequence.
- Escape completion triggers the sunset/home transition and then the existing family-home chapter.
- The chase reuses the existing scene, actors, point-and-click movement, keyboard/touch controls and renderer; no parallel mission system was introduced.
- V8 inline-script syntax validation passed. Chase balance, collision/fail states, visual review, browser/mobile QA and performance profiling remain NOT RUN / NOT VERIFIED.
- Latest source commit: `80e842f233b40b4fbc5e6ba9a0fcc67ad0181585`; `index.html` blob: `cbe8f5ecbfd340213b584c82baf0122444fee8b9`.
- Canonical roadmap v1.0.56: [Strategic Operational Roadmap](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md).
- QA tracking: [Manual Testing issue #42](https://github.com/mobinabinshun-beep/Manual-Testing-and-Reporting-Log/issues/42).


### Opt-in render profiling (diagnostic only)

- Open the playable page with `?profile=1` appended to its URL to enable the diagnostic sampler; normal play leaves profiling disabled.
- Read `window.__SS_RENDER_STATS__` in the browser developer console. It exposes a rolling window of up to 180 samples: uncapped RAF interval, update duration, draw duration, whether a draw occurred, render cadence, active-motion state, background-cache validity, sprite-cache entries and active spray-particle count.
- Example: `https://mobinabinshun-beep.github.io/S.S/?profile=1`
- This is measurement instrumentation, not a performance-pass claim. Browser/device baseline, median/p95 analysis, memory profiling and QA remain NOT RUN until a real session is recorded.
- Source instrumentation commit: `c27d9d82cc45262df744c7051f3701a5e5a833d9`; frame-interval accuracy follow-up: `dcd1d3e65b2bcd443a78dd7477e9004662d06cd6`.


## Demand-driven rendering pass (0.9.3)

- The existing Canvas renderer now releases its animation-frame callback when the scene is fully idle; it wakes on pointer, keyboard, touch, story, and timed UI activity.
- Active gameplay retains the existing adaptive draw cadence, background/sprite caches, and reduced-motion behavior. No second renderer or scene loop was introduced.
- The final chapter transition clears the RAF handle. Opt-in profiling now reports whether a frame is currently scheduled.
- Source read-back verified. Browser/device QA, real frame-time comparison, memory profiling, and live deployment verification remain pending; no FPS or battery improvement is claimed without measurements.

## Police encounter — previous build 0.9.3 (superseded by 0.9.5)

- The age-five winter-night chase uses a stylized black-and-white LAPD-inspired patrol car; an officer exits and approaches an independently selected active participant.
- Mohammad and each active NPC receive an independent 25% arrest roll. Previous 0.9.3 behavior could end the chapter if Mohammad was caught; this was superseded in 0.9.5 by a recoverable boundary setback with no mission-failed screen.
- If Kwame, Ama, or an active graffiti friend is caught, tap the on-screen action area or press Space/E five times during the escort to break free before reaching the car.
- This is a fictional, non-graphic game mechanic; the car styling references the LAPD's documented black-and-white patrol livery.
- Browser, touch-device, and performance verification remain pending; source readback alone is not a playtest.


## Current playable update — build 0.9.5

- Removed the automatic bicycle-fall damage applied when the opening scene starts. Mohammad begins the playable story without forced damage.
- Replaced the critical-stress fatal game-over path with a short recoverable breathing pause; the stress threshold no longer kills the character or ends the chapter.
- Replaced police-car capture of Mohammad with a recoverable roadblock setback. The player is repositioned before the boundary, receives a clear alley-direction hint, and can continue the chase; no reload or mission-failed screen is shown.
- Kept the three green-shirt cyclists as Kwame's friends; the story's fourth rider is Kwame, not a fourth friend profile.
- Replaced the placeholder G.S wall marks with a custom path-based green Wildstyle vector asset and wired the asset into the three in-world graffiti placements. The requested Diploma Regular typeface file/license has not been verified; the artwork is custom vector lettering, not a claim that the font is embedded.
- Bounded the existing pixel-sprite cache to 96 entries with oldest-entry eviction. The existing Canvas renderer, one RAF loop, static background cache, visibility-aware pause, reduced-motion and adaptive draw cadence remain the only rendering path.
- Removed the damage-based movement-speed penalty from the player update path; no incoming damage is currently triggered by the playable slice.
- Build/version metadata is 0.9.5. JavaScript inline-script compile-only and GitHub read-back checks passed. Live browser playthrough, mobile/touch visual QA, real-device FPS/frame-time, heap/memory and low-end hardware measurements remain NOT RUN / NOT VERIFIED. No measured performance gain is claimed.


## Viewport-aware render suspension — build 0.9.6

- Added visibility ownership to the existing game-stage lifecycle: when the game stage leaves the viewport, the single RAF loop is cancelled and update/draw work stops; it wakes automatically when the stage returns.
- Offscreen suspension clears held input, closes the active Web Audio context, and freezes the heart/ECG CSS animations. The static scene cache and bounded sprite cache are retained for fast, state-safe re-entry.
- Hidden-tab pause, page teardown cleanup, reduced-motion, adaptive draw cadence, actor viewport culling, and the existing single Canvas renderer remain intact. No second renderer, loop, scene manager, or cache was introduced.
- V8 inline-script compile-only validation and GitHub source read-back passed. Live browser/scroll/BFCache QA, device profiling, FPS/frame-time, heap/memory and low-end hardware measurements remain NOT RUN / NOT VERIFIED. No measured performance gain is claimed.


## Childhood continuity, seated character staging and physiology HUD — build 0.9.7

- Removed the unsupported age-six neighborhood-club registration branch from the childhood-origin ending. The chapter now closes with the friends reuniting on the front steps outside Kwame's mother's home.
- Re-staged the three local friends in scene 3 as seated pixel-art characters on the front steps, with small idle breathing motion; their separate identities and clothing palettes remain distinct.
- Rebuilt the oversized heart overlay as a compact, integrated heart/ECG monitor with BPM, a visible adrenaline meter, speed tier and a three-zone tension strip (RESIST / ESCAPE / DANGER).
- Replaced the misleading cardiac-risk/death-probability display with a clearly labeled game simulation. Adrenaline tiers provide 1× below 25%, 2× from 25%, and 3× from 50%; combined sprint speed is capped at 3×.
- The final tension zone triggers a recoverable breathing pause during the police chase, never a death or mission-failed state. The meter is a gameplay abstraction, not a medical reading, blood concentration or real-world cardiac-risk estimate.
- Kept the single Canvas renderer, one demand-driven RAF loop, existing caches, viewport suspension and low-power cadence. The resting physiology baseline no longer forces a perpetual RAF loop; the loop can settle back to idle after the display values recover.
- V8 inline-script compile-only and GitHub source read-back passed. Live browser playthrough, screenshot review, mobile QA and real-device frame-time/heap profiling remain pending.


## Current playable update — build 0.9.7

- Childhood continuity: the unsupported age-six Neighborhood Club registration branch is removed; the chapter ends with the friends reuniting on the front steps outside Kwame's mother's home.
- The three local friends in the alley chapter now sit on those front steps, with subtle idle motion.
- The heart HUD is a compact integrated heart/ECG monitor with simulated BPM, adrenaline, 1×/2×/3× speed tiers, and RESIST / ESCAPE / DANGER tension zones.
- The danger meter is a gameplay tension model only; it does not calculate real cardiac risk or cause character death. High tension causes a recoverable breathing pause.
- V8 compile-only validation passed. Browser/device QA and performance measurements remain pending.


## NPC and graffiti development specification

The new [NPC & Graffiti Execution Specification v1.0.0](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/SS-NPC-GRAFFITI-EXEC-SPEC-001-fa.md) defines the two NPC classes, autonomous companion behavior, player-only Mohammad controls, midnight graffiti mission, police pursuit/recovery, rescue logic, debug panels and acceptance checklist. These are planned requirements; implementation and playtesting are pending.
