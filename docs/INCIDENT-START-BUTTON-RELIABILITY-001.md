# Incident Report: Title-screen Start Button Reliability

**Status:** Open — deployed fix is present, but real-browser confirmation is still required.  
**Severity:** P1 for first-play usability.  
**Affected surface:** GitHub Pages title screen / opening story transition.  
**Production URL:** https://mobinabinshun-beep.github.io/S.S/  
**Latest relevant commit:** e14d3af2e28877a6395023cd93fe638f12ca22c2

## User-visible symptom
The user repeatedly reported that activating the title-screen START control did not begin the game. Earlier code changes passed automated runtime validation, but that did not establish that the real button worked in a browser/device session.

## Change history and evidence
- 239afd55c50d34e0e50a64907c7ad5e9002b083b — initial start-path repair.
- 23599033fe10c98374ef6d0127b4113f0544bb08 — hardened start handling and visibility behavior; automated checks passed, user still reported failure.
- a46cf0bceeb2cdb41bff49ed82cbae54e3bfce3f — changed title/story wording to midday; Pages deploy and runtime validation passed.
- 5dd3ac7193bdc8441475e96be00b42bf21c37ecb — added pointerup and click handling and disconnected the viewport observer after start. Runtime validation passed; the Pages run for this exact SHA was cancelled, so it is not deployment evidence.
- e14d3af2e28877a6395023cd93fe638f12ca22c2 — restored Enter/Space keyboard start on the title screen. Both latest runtime validation and Pages deployment completed successfully:
  - Runtime validation: https://github.com/mobinabinshun-beep/S.S/actions/runs/53072573731
  - Pages deployment: https://github.com/mobinabinshun-beep/S.S/actions/runs/53072572875

## Current assessment
The latest production deployment succeeded, and keyboard start has been restored as an additional entry path. However, automated runtime checks and a successful Pages deployment do **not** prove that pointer/touch activation works in actual browsers. No real browser/device click-through has been recorded in this incident. Therefore this incident remains open pending manual QA.

## Suspected failure modes to verify
1. Pointer/touch event path does not reach the start control or is intercepted by an overlay.
2. Start transition succeeds but the game loop is suspended by viewport/visibility lifecycle logic.
3. A browser/device-specific event-order difference prevents the intended transition.
4. A JavaScript exception occurs during opening-scene initialization.

These are hypotheses, not confirmed root causes.

## Required regression checks
- Desktop Chrome and Firefox: click START once; opening scene begins and animation continues.
- Mobile Safari and Android Chrome: tap START once; opening scene begins without requiring a second tap.
- Keyboard: Enter and Space each start the title screen; held/repeated keydown does not start twice.
- Confirm overlay hides, player/opening riders initialize, opening phase advances, and animation remains active.
- Confirm pause/resume and tab visibility changes do not leave the game permanently suspended.
- Capture browser console errors and record browser, OS/device, viewport, and exact reproduction steps.

## Prevention / release gate
Do not mark this incident resolved based only on static checks, runtime scripts, or Pages deployment. Require a recorded manual browser/device smoke test for pointer, touch, and keyboard start paths after changes to title-screen events, overlays, or render/viewport lifecycle code. Keep this report linked from future fixes and update it with the verified root cause and test evidence before closing.


## Follow-up debugging — 2027-01-01

### Code-level finding
The render lifecycle initializes `viewportActive` to `false` whenever `IntersectionObserver` exists. The frame scheduler `wakeLoop()` refuses to schedule animation while `viewportActive` is false. The initial title-screen click handler set `started=true` but did not force the viewport active. This creates a startup race: if activation occurs before the observer's first positive visibility callback (or if that callback reports the stage as not intersecting), the game state can enter "started" without starting its animation loop. This is the leading code-level cause found; a real-browser reproduction is still required to call it the confirmed incident root cause.

### Corrective change
- The start transition now explicitly marks the viewport active and disconnects the observer after the player deliberately starts the story, so a later stale visibility callback cannot suspend the opening.
- The button now uses the browser's native `click` activation path only. A separate `pointerup` listener was removed because changing the overlay during pointer-up can interfere with the browser's subsequent synthesized click targeting.
- Enter and Space keyboard activation remains supported.

### Regression coverage added
A Playwright browser test now exercises desktop click and mobile tap, asserts the overlay closes, and checks that the canvas actually changes over time. The runtime workflow installs Chromium and runs this test. Until that workflow is green, the finding remains provisional and this incident remains open.


### Historical introduction point
The render-lifecycle regression was introduced in commit `c93047ec6dc7` on **2026-12-29 05:09:59 UTC** (message: “S.S: suspend render lifecycle outside active viewport”). That commit changed `viewportActive` to initialize as false when `IntersectionObserver` is available, added the visibility gate to `wakeLoop()`, and deferred the initial title composition until the observer reported the stage visible. Commit `1b784d391a44` at **05:10:12 UTC** tightened the observer root margin from 64px to 0px. The original start handler did not force viewport activation. This is the earliest identifiable introduction of the lifecycle dependency in the repository history.

The regression was therefore introduced by the repository change on 2026-12-29, not by the corrective edits made on 2027-01-01. The 2027-01-01 repair attempts were mine and did not initially add browser-level verification; that was an error in the debugging/release process.

The Playwright regression suite now also delays the observer callback for five seconds and clicks START before it fires. This directly exercises the race condition described above.
