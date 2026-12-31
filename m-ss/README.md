# M-S.S — Mohammad Street Stars

**Product ID:** NUGS-GAME-MSS-001  
**Prototype:** 0.3.2 · **Status:** reusable render ordering, bounded particles and low-power draw pacing integrated / art review pending / browser QA pending  
**Canonical game source:** this folder in [S.S](https://github.com/mobinabinshun-beep/S.S/tree/main/m-ss)  
**Playable route:** [M-S.S on GitHub Pages](https://mobinabinshun-beep.github.io/S.S/m-ss/)

M-S.S is the adult-Mohammad 2D street beat-'em-up prototype. The current build is an arena-like bounded scene; continuous side-scrolling and forward camera/world progression are planned but not implemented. It is separate from the childhood S.S experience in the repository root. The two products share narrative continuity, not an executable or identical gameplay.

## Current prototype

- Title screen and start flow.
- Keyboard, touch and click-to-move controls; clicking a walkable point directs adult Mohammad toward that position.
- Fictional street challengers with simple approach/attack behavior.
- Health, score, level progression (1,000 points per level), defeat and restart.
- Pause/resume, visibility/blur pause and optional synthesized sound.
- One Canvas and one RAF loop; pause/hidden states cancel the active RAF.
- Adult Mohammad and challengers use articulated alternating leg strides and counter-swinging arms; animation phase now advances by the capped frame delta rather than one step per rendered frame. Enemy sprites receive a valid facing direction and can spawn on either side of the player. Street façades, windows, lamps and pavement detail have a bounded pixel-art enhancement pass.
- Adult Mohammad's procedural sprite blockout now includes quiff, full beard/moustache, hoodie/hood, undershirt, separate provisional-color scarf, necklace, loose trousers, boots, gloves, red left armband and green right wristband.

## Controls

- Move: WASD, arrow keys, or click a walkable point.
- Attack: Space / Enter or touch HIT.
- Jump: J or touch JUMP.
- Pause / resume: P or on-screen button.
- Sound: on-screen SOUND toggle.

## Canonical source boundaries

- **Game code:** this folder in `mobinabinshun-beep/S.S`.
- **Runtime contract:** [NU-Motor-Reservoir / M-S.S Runtime Spec](https://github.com/mobinabinshun-beep/NU-Motor-Reservoir-NUGS/blob/main/products/M-S.S/GAME-RUNTIME-SPEC-fa.md).
- **Character identity:** [NU-Core-Reservoir / Character Master Reference](https://github.com/mobinabinshun-beep/NU-Core-Reservoir-NUGS/blob/main/products/M-S.S/CHARACTER-MASTER-REFERENCE-fa.md).
- **Production roadmap:** [Documentation / Strategic Operational Roadmap](https://github.com/mobinabinshun-beep/Documentation/blob/main/05-PROJECT-SPECIFICATIONS/MSS-STRATEGIC-OPERATIONAL-ROADMAP-001-fa.md).

## Known specification gaps

- The character is still procedural blockout art; sprite sheets, separate exportable layers, manifests, multi-view consistency and owner approval remain open.
- Scarf color is unspecified in the Character Master and remains provisional.
- The specified title turntable, blue ring, camera transition and cinematic intro are not yet implemented.
- The update uses a capped frame delta rather than the runtime spec's fixed-timestep simulation.
- Runtime progression is not yet a continuous forward-moving world/camera; horizontal player movement and background parallax do not satisfy the forward-progression contract.
- Difficulty currently scales continuously with level; the specified bounded difficulty step every 10 levels is not implemented.
- The specified maximum three-scene backtrack rule, scene/chunk progression and checkpoint model are not implemented.
- Enemy contact and attack checks use simple distance/coordinate thresholds; configurable, independently tested collision/hitbox contracts are not present.
- The full character animation/state hierarchy (including damage/recovery, rest and sleep priorities) is not implemented; the current character remains a procedural blockout.
- The adult M-S.S narrative beats/source are not linked to this prototype. S.S childhood is a narrative prequel, not a substitute for an adult-game story bible; narrative fidelity for M-S.S is therefore not yet scoreable.
- Deterministic replay, save namespace, contextual Select/Confirm, full animation state hierarchy, audio controls beyond mute, asset provenance validation and browser/device QA remain open.
- No FPS/frame-time/heap measurements or owner art acceptance are claimed.
- UI/HUD/dialogue are English-only hard-coded strings; approved locale catalog, RTL/LTR and translated text QA are not implemented.

## Verification

The source has been read back from `main`; JavaScript compile-only validation passed for both S.S and M-S.S after the latest code pass, and both pages have no duplicate HTML IDs. This is static validation only: browser/device QA, mobile playthrough, performance profiling, Human QA and owner approval remain pending. No final release or visual acceptance is claimed.
