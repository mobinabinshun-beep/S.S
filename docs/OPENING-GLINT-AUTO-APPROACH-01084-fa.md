# S.S — Opening Glint Auto-Approach Fix · Build 0.10.84

Date: 2027-01-02

## Scope

This is a narrowly scoped correction for the opening gameplay handoff only:
- After the opening fade completes, Mohammad automatically walks from the handoff spawn point to the sunlit glint at world coordinates (480, 350).
- Arrival triggers the existing glint interaction and continues the existing story beat.
- Free-roam movement, other objectives, cutscene timing, fade transitions, controls, physiology rules, scene content, and M-S.S are intentionally unchanged.

## Implementation

- Added a dedicated movement branch guarded by all of:
  - `openingHandoffCompleted`
  - `scene === 0`
  - `openingPhase === 'investigate-glint'`
  - an active `moveTarget`
- The dedicated branch uses a finite, bounded speed multiplier and clamps each frame's movement step to the remaining distance. This avoids a zero/invalid physiology speed value leaving this specific opening approach stalled or overshooting.
- The existing generic `moveTarget` branch remains in place for every other movement case.
- Runtime file changed: `index.html`.
- Regression test changed: `tests/uninterrupted-opening.browser.cjs`; desktop and mobile must reach the exact glint coordinates (480, 350) and trigger the existing collision beat without any user input.
- Build metadata: 0.10.84.

## Validation

Required CI checks:
1. Embedded JavaScript syntax.
2. Standalone engine/adapter syntax.
3. StressEngine/interoperability tests.
4. Desktop and mobile start flow.
5. Render/fade handoff regression.
6. Uninterrupted opening regression, including exact glint arrival and no-input progression.
7. Cutscene controls regression.

A green CI run is required before merging. Physical-device touch/visual QA is separate and must not be inferred from browser automation.

## Change boundary and rollback

- Work is isolated on branch `fix/opening-glint-auto-approach`; `main` is not changed by this branch.
- Runtime change commit: `49bc117965ae3bdcb020265bce418eb5caf2bf2d`.
- Build metadata commit: `1f49352e4762a49643d04b46b9f83ad41ab46aa4`.
- Regression test commit: `a9a530c914a52ebb33423ef6cc7d131dc1c1f168`.
- To discard the proposal safely, close the pull request without merging. If it has already been merged, revert the merge commit (or revert the three commits above in reverse order); do not manually delete unrelated files.
- The previous production baseline remains available at main commit `899778b9ac1e230e4747fc4637db8974fdfa4dc9` (Build 0.10.83).
