# Incident: S.S opening handoff leaves a dark, unplayable screen

- Date: 2027-01-01
- Affected area: `index.html` opening sequence, `bicycle-pass-clear` → `investigate-glint`
- Severity: blocker; player cannot reliably enter gameplay
- Status: code correction committed; browser CI and Pages deployment pending

## Evidence and actual failure

The runtime validation job `53190932894` failed in `tests/render-performance.browser.cjs` after the START button passed on desktop and mobile. The browser diagnostic reported:

- `scene: 0`
- `openingPhase: bicycle-pass-clear`
- Sweet rider position beyond the right edge (`x: 1058`)
- `viewportActive: true`
- `raf: true`

This proves the rider animation completed and the animation-frame loop remained scheduled, but the opening sequence did not release gameplay. Earlier fixes were not valid: they relied on a fade completion callback and a timeout nested in the normal gameplay update branch. A visual transition therefore remained a gate in the state handoff, and the fallback did not provide an independent, verifiable exit.

## Corrective change

The opening handoff now has a watchdog in the main RAF loop, driven by the RAF timestamp rather than the fade callback or accumulated simulation delta. Once the rider exits:

1. The watchdog starts one short fade.
2. It completes the handoff after a bounded interval even if the fade callback does not run.
3. It clears the transition overlay and transient input/target state.
4. It restores a visible gameplay scene and marks `openingHandoffCompleted`.
5. It automatically moves Mohammad toward the glint objective and activates the normal interaction at arrival, matching screenplay §10.13.12. Manual player input can still take over.

The watchdog is deliberately independent of the simulation's low-power dt cap. The fade is presentation only; it cannot hold the game state hostage.

Cutscene text previously typed itself but never advanced to the next line or invoked its completion callback without Space/E. This contradicted screenplay §10.13.12, which requires timed automatic progression. Each fully revealed line now receives a short readable hold and then advances automatically; manual Space/E and hold-to-fast-forward remain available.

The decisive browser diagnostic showed the RAF loop stopped after a mobile viewport resize while `started=true`, `paused=false`, `document.hidden=false`, and no blur/visibility events had fired. The source's `IntersectionObserver` was the remaining lifecycle gate: it cancelled RAF when the game stage briefly fell below its intersection threshold during orientation/layout changes. That observer is now removed as a simulation gate. The loop continues across viewport/orientation changes; page visibility explicitly cancels and restarts RAF, and blur only clears held inputs. This avoids false offscreen suspension and stale RAF IDs.

## Regression coverage added

- Low-power mobile and desktop must reach the completed handoff.
- The game canvas must contain visible rendered pixels.
- The cinematic overlay canvas must be transparent and fade alpha zero after handoff.
- The glint objective must start automatically without a click.
- The opening must progress into the next cinematic beat without player input.
- Cutscene lines must auto-advance without player input; keyboard/touch controls remain available and are tested after automatic opening progression.
- A synthetic `window.blur` must not pause or stop canvas motion.
- Simulated document hide/show must cancel and restart the RAF loop without leaving gameplay paused.
- Mobile portrait-to-landscape viewport changes must not suspend the simulation or strand the opening handoff.

## Verification gate

The browser test and Pages deployment must both pass on the same latest commit before calling this incident resolved. Human visual/touch QA on the player's device remains a separate requirement; automated browser tests do not prove performance on every physical phone.
