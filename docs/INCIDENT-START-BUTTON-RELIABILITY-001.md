# Incident Report: Title-screen START button does not launch the game

**Status:** Code fix deployed; automated desktop/mobile browser regression passes. Keep issue open until manual device QA passes.  
**Severity:** P1 — blocks first-time gameplay.  
**Production URL:** https://mobinabinshun-beep.github.io/S.S/

## Confirmed primary root cause

The inline game script aborted before it could attach the START button handler.

- The portable NUGS core was upgraded from **1.0.0 to 1.1.0** in commit `21e93106612e`, dated **2027-01-01 00:58:40 UTC**.
- The game bootstrap still required `StressEngine.version === '1.0.0'`.
- On loading the page, the actual core version was 1.1.0, so the guard threw `NUGS Stress & Adrenaline Core failed to load`.
- Because that exception occurred before `startButton.addEventListener(...)`, mouse/touch clicks had no game-start handler. This precisely explains the inert button.
- A real Chromium run captured the exact exception at `index.html:309` and confirmed the overlay remained visible after clicking. Run: https://github.com/mobinabinshun-beep/S.S/actions/runs/53073299502

The engine upgrade commit was authored in the repository history by `mobinabinshun-beep`. The mismatch was introduced by changing the engine version without updating the consumer's exact-version guard. The earlier automated workflow only checked JavaScript syntax and StressEngine unit tests; it did not load the full page in a browser, so it missed the bootstrap exception.

## Secondary lifecycle risk

A separate latent race was introduced in commit `c93047ec6dc7` on **2026-12-29 05:09:59 UTC**: `viewportActive` defaults to false when IntersectionObserver exists, while `wakeLoop()` requires it to be true. The original start path did not force activation. Commit `1b784d391a44` at 05:10:12 UTC tightened the observer root margin. This was not the exception that made the current button inert, but it could independently leave the game idle if the observer callback had not fired.

## Corrective changes committed

- Commit `4459eda547c88aa8cccbca1315565654a7b7a198`: replaced the brittle exact-version check with required API capability checks (`createState`, `update`, `applyDamage`). Compatible minor engine upgrades will no longer abort the game.
- Commit `b63af1854d6026a534b4173099c1c71f0dfb44fa`: start activation uses the native click event rather than a separate pointer-up handler.
- The start transition explicitly sets `viewportActive=true` and disconnects the observer after deliberate activation.
- Enter and Space keyboard start remains supported.
- Playwright coverage exercises desktop click, mobile tap, and click before a deliberately delayed visibility-observer callback. It also checks for page errors and actual canvas motion.

## Regression prevention / release gate

The CI workflow must load the complete game in Chromium, verify that the START overlay closes, and verify that the canvas continues changing. It must fail on uncaught page errors. Do not treat syntax checks or unit tests as proof of startup health.

Manual QA still required:
- Desktop Chrome and Firefox: click START once.
- iOS Safari and Android Chrome: tap START once.
- Enter and Space keyboard activation.
- Confirm opening riders animate, no console errors occur, and pause/resume and tab visibility remain functional.

Record browser, OS/device, viewport, reproduction steps, and console output. Close this incident only after the browser workflow and manual device checks pass.


## Verification result — 2027-01-01 02:07 UTC

- Fix: `4459eda547c88aa8cccbca1315565654a7b7a198` — API capability validation.
- Browser workflow: **PASS** — https://github.com/mobinabinshun-beep/S.S/actions/runs/53073527555
  - `PASS: desktop click`
  - `PASS: mobile tap`
  - `PASS: click before visibility observer callback`
  - No uncaught page errors were reported.
- GitHub Pages deployment: **PASS** — https://github.com/mobinabinshun-beep/S.S/actions/runs/53073525987

The fix is deployed. This proves the page loads and the start transition works in automated Chromium desktop/mobile emulation, including the delayed-observer race. It does not replace hands-on testing on the user's actual device/browser, so keep the tracking issue open until that final check is recorded.
