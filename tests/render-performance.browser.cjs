const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      hasTouch: true,
      isMobile: true
    });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => {
      Object.defineProperty(navigator, 'hardwareConcurrency', { configurable: true, get: () => 2 });
      Object.defineProperty(navigator, 'deviceMemory', { configurable: true, get: () => 2 });
    });
    await page.goto('http://127.0.0.1:4173/?profile=1', { waitUntil: 'networkidle' });
    assert.ok(await page.locator('.controller-guide').isVisible(), 'entry screen must explain keyboard, mouse and touch controls before play');
    assert.match(await page.locator('.controller-guide').textContent(), /PHONE · TOUCH/);
    await page.locator('#start').tap();
    await page.waitForFunction(() => document.querySelector('#overlay')?.classList.contains('hide'));
    assert.ok(await page.locator('#rotate-prompt').isVisible(), 'portrait phone may show a non-blocking optional landscape hint');
    const portraitHint = await page.locator('#rotate-prompt').evaluate(el => ({position:getComputedStyle(el).position, pointerEvents:getComputedStyle(el).pointerEvents, height:el.getBoundingClientRect().height, viewport:innerHeight}));
    assert.equal(portraitHint.position, 'fixed');
    assert.equal(portraitHint.pointerEvents, 'none', 'orientation hint must never capture input');
    assert.ok(portraitHint.height < portraitHint.viewport / 5, 'orientation hint must not cover or block the game');
    assert.match(await page.locator('#rotate-prompt').textContent(), /OPTIONAL/);
    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForTimeout(100);
    const mobileLandscape = await page.evaluate(() => {
      const stage = document.querySelector('#game-stage').getBoundingClientRect();
      const controls = getComputedStyle(document.querySelector('#controls'));
      return { stageWidth: stage.width, stageHeight: stage.height, topDisplay: getComputedStyle(document.querySelector('#top')).display, controlsDisplay: controls.display };
    });
    assert.ok(mobileLandscape.stageHeight >= 380, 'landscape game stage should use almost the full phone height');
    assert.ok(mobileLandscape.stageWidth >= 670, 'landscape game stage should retain a wide 16:9 play area');
    assert.equal(mobileLandscape.topDisplay, 'none', 'nonessential header must not consume landscape play space');
    assert.equal(mobileLandscape.controlsDisplay, 'flex', 'touch controller must remain available in landscape');

    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.samples?.length >= 12, undefined, { timeout: 5000 });
    await page.waitForTimeout(150);

    let stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(stats.build, '0.10.66');
    assert.equal(stats.lowPowerMode, true, 'low-power hardware tier should be detected');
    assert.ok(stats.openingCastIds.includes('sweet') && stats.openingCastIds.includes('ryder') && stats.openingCastIds.includes('smoke'), 'opening cast identities must remain stable');
    assert.ok(stats.openingRiderAgeTiers.some(rider => rider.id === 'sweet' && rider.ageTier === 'older-child'), 'Sweet must retain the documented older-child age tier');
    assert.ok(stats.rafCallbacks <= 65, 'low-power simulation should not update at 60Hz');
    assert.ok(stats.rafCallbacks >= 15, 'low-power simulation should remain responsive');
    const activeSamples = stats.samples.filter(sample => sample.activeMotion);
    assert.ok(activeSamples.length > 0, 'test should capture active gameplay/cutscene frames');
    assert.ok(activeSamples.every(sample => sample.renderIntervalMs === 33.34), 'active low-power rendering should target ~30fps');

    // 1) Cinematic A: Sweet alone crosses; no player click is needed to reach Gameplay A.
    // 2) Gameplay A: Mohammad follows the glint after a soft blink handoff.
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'investigate-glint', undefined, { timeout: 12000, polling: 25 });
    stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.deepEqual(stats.openingPassRiderIds, ['sweet'], 'Sweet must be the only rider in the opening street pass');
    assert.ok(stats.transitionFadeAlpha > 0, 'Cinematic A must hand off to Gameplay A through the soft blink');
    const canvas = page.locator('#game');
    const glintA = await page.evaluate(() => window.__SS_RENDER_STATS__.openingGlintT);
    await page.waitForTimeout(180);
    const glintB = await page.evaluate(() => window.__SS_RENDER_STATS__.openingGlintT);
    assert.notEqual(glintA, glintB, 'glint animation must keep advancing independently during gameplay');
    let offscreenBefore = await page.evaluate(() => window.__SS_RENDER_STATS__.openingRiderPositions.map(r => ({id:r.id,x:r.x})));
    assert.ok(offscreenBefore.every(r => r.x >= 1032), 'passed riders should be outside the viewport');
    await page.waitForTimeout(220);
    const offscreenAfter = await page.evaluate(() => window.__SS_RENDER_STATS__.openingRiderPositions.map(r => ({id:r.id,x:r.x})));
    assert.deepEqual(offscreenAfter, offscreenBefore, 'offscreen riders must not keep updating after their pass');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'rider-approach', undefined, { timeout: 12000, polling: 25 });
    let autoStats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.ok(autoStats.playerX >= 440 && autoStats.playerX <= 520, 'the protagonist must reach the glint automatically without a click');
    assert.equal(autoStats.openingCollisionTriggered, false, 'the collision beat begins only after the autonomous approach');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.transitionFadeAlpha > 0, undefined, { timeout: 3000, polling: 20 });

    // 3) Cinematic: Ryder warns, Smoke collides with Mohammad, then Kwame arrives and argues.
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingCollisionTriggered === true, undefined, { timeout: 18000, polling: 25 });
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'kwame-arrival', undefined, { timeout: 5000, polling: 25 });
    let arrivalStats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(arrivalStats.kwameMounted, true, 'Kwame must arrive mounted on the bicycle');
    assert.equal(arrivalStats.kwamePedaling, true, 'Kwame must visibly pedal while riding into the collision scene');
    assert.equal(arrivalStats.kwameSeatOffsetX, 0, 'mounted Kwame hips must align with the bicycle saddle, not the frame or rear wheel');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'kwame-dismount', undefined, { timeout: 16000, polling: 25 });
    let cinematicStats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.ok(cinematicStats.playerX >= 440 && cinematicStats.playerX <= 520, 'collision must stay near the horizontal center');
    assert.ok(cinematicStats.playerY >= 330 && cinematicStats.playerY <= 365, 'collision must stay above the dialogue panel');
    assert.deepEqual(cinematicStats.openingGlintAnchor, { x: 480, y: 350 }, 'glint and collision approach point must share the raised center anchor');
    assert.equal(cinematicStats.kwameMounted, true, 'Kwame remains mounted through the braking stop before dismount begins');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'kwame-argument', undefined, { timeout: 5000, polling: 25 });
    cinematicStats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(cinematicStats.kwameMounted, false, 'Kwame must finish dismounting before the argument');
    assert.ok(cinematicStats.kwameSeatOffsetX >= 13, 'standing Kwame must clear the saddle after dismounting');
    assert.equal(cinematicStats.kwamePedaling, false, 'Kwame must not pedal while standing beside Mohammad');
    assert.ok(cinematicStats.openingKwameDismountT >= 26, 'the dismount transition must complete before the argument');
    assert.equal(cinematicStats.playerFallen, true, 'Smoke collision must cause the documented fall');
    assert.equal(cinematicStats.openingKwameBrakePlayed, true, 'Kwame must complete the audible hard-brake stop before the argument');
    assert.equal(cinematicStats.openingFallPose, true, 'fall pose must remain active through the argument cutscene');
    assert.match(cinematicStats.cutsceneLine, /^Ryder:/, 'Ryder must be the speaker in the argument');
    assert.equal(cinematicStats.activeSpeakerId, 'ryder', 'the active dialogue speaker must drive the matching actor gesture');
    const smokeBesideKwame = cinematicStats.openingRiderPositions.find(r => r.id === 'smoke');
    const ryderBesideKwame = cinematicStats.openingRiderPositions.find(r => r.id === 'ryder');
    assert.ok(smokeBesideKwame.x - cinematicStats.kwameX >= 95, 'Smoke and Kwame must retain distinct non-overlapping bicycle footprints');
    assert.ok(ryderBesideKwame.x - smokeBesideKwame.x >= 95, 'Ryder and Smoke must retain distinct non-overlapping bicycle footprints');
    assert.equal(smokeBesideKwame.stopCause, 'kwame-braked', 'Smoke must stop in response to Kwame braking, not by an unexplained snap');
    assert.equal(ryderBesideKwame.stopCause, 'kwame-braked', 'Ryder must stop in response to Kwame braking, not by an unexplained snap');
    assert.deepEqual(cinematicStats.openingDepthOrder.slice(-4), ['ryder','kwame','mohammad','smoke'], 'actors must composite from rear to front by their ground-depth anchors');
    assert.equal(cinematicStats.cutsceneSpeed, 1, 'each new cutscene must start at normal speed');
    const lineIndexBefore = cinematicStats.cutsceneIndex;
    await page.locator('#cutscene-speed').tap();
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.cutsceneSpeed === 2, undefined, { timeout: 1500, polling: 25 });
    cinematicStats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(cinematicStats.cutsceneSpeed, 2, 'speed control must switch the whole cinematic simulation to 2x');
    assert.match(await page.locator('#cutscene-speed').textContent(), /2×/, 'speed button must expose the active playback rate');
    await page.locator('#cutscene-next').tap();
    await page.waitForFunction((before) => {
      const s = window.__SS_RENDER_STATS__;
      return !!s && (s.cutsceneIndex > before || (s.cutsceneIndex === before && s.cutsceneShown >= s.cutsceneLineLength));
    }, lineIndexBefore, { timeout: 1500, polling: 25 });
    cinematicStats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(cinematicStats.openingPhase, 'kwame-argument', 'advancing dialogue must not change the choreography phase');
    assert.equal(cinematicStats.cutsceneActive, true, 'next-line control must keep the cutscene active');
    if (cinematicStats.cutsceneIndex === lineIndexBefore) {
      assert.equal(cinematicStats.cutsceneShown, cinematicStats.cutsceneLineLength, 'first advance reveals the current line without skipping its text');
      await page.locator('#cutscene-next').tap();
    }
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.cutsceneLine?.startsWith('Kwame:'), undefined, { timeout: 5000, polling: 25 });
    cinematicStats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(cinematicStats.activeSpeakerId, 'kwame', 'Kwame body gesture must follow Kwame dialogue');
    await page.locator('#cutscene-skip').tap();
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'sweet-return' && window.__SS_RENDER_STATS__?.cutsceneActive === false, undefined, { timeout: 3000, polling: 25 });
    cinematicStats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(cinematicStats.openingPhase, 'sweet-return', 'skip scene must invoke the original continuation exactly once');
    assert.equal(cinematicStats.cutsceneActive, false, 'skip scene must close the dialogue overlay');


    // Sweet returns to the group; Smoke's two lines keep their order and speaker identity.
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'sweet-return', undefined, { timeout: 12000, polling: 25 });
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'sweet-mediation', undefined, { timeout: 25000, polling: 25 });
    const sweetAfter = await page.evaluate(() => window.__SS_RENDER_STATS__.openingRiderPositions.find(r => r.id === 'sweet')?.x);
    assert.ok(sweetAfter < 960, 'the same Sweet actor must return from ahead into the visible scene');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.cutsceneLine?.includes('Same old story'), undefined, { timeout: 6000 });
    cinematicStats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.match(cinematicStats.cutsceneLine, /^Smoke:/, 'Smoke must say the recurring-story line');
    assert.equal(cinematicStats.activeSpeakerId, 'smoke', 'Smoke gesture must sync to Smoke dialogue only');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.cutsceneLine?.includes('See you, Kwame'), undefined, { timeout: 6000 });
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'group-departure', undefined, { timeout: 8000 });

    // 4) Gameplay-to-cinematic handoff is automatic: no click on Kwame is required.
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'kwame-help-gameplay', undefined, { timeout: 20000, polling: 25 });
    stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(stats.openingHelpActive, true, 'Kwame recovery must run as its own gameplay beat');
    assert.equal(stats.kwameMounted, false, 'Kwame must remain dismounted while helping Mohammad');
    assert.equal(stats.kwamePedaling, false, 'Kwame must not show pedaling while standing beside Mohammad');
    assert.equal(stats.playerFallen, true, 'Mohammad remains down until Kwame helps him');
    assert.ok(stats.transitionFadeAlpha > 0, 'Cinematic B must blink into Gameplay B');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'meet-kwame', undefined, { timeout: 8000, polling: 25 });
    stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(stats.openingCinematicActive, false, 'gameplay must own input after Kwame finishes helping');
    assert.deepEqual(stats.openingRiderIds, [], 'riders must be removed from the active roster after leaving the viewport');
    assert.equal(stats.playerFallen, false, 'Kwame must finish the stand-up recovery');
    assert.equal(stats.openingHelpActive, false, 'gameplay input must return after the recovery');
    assert.deepEqual(stats.openingDepartureOrder, ['sweet','ryder','smoke'], 'the three friends must leave in the owner-approved order');

    // 5) Cinematic: the game automatically approaches Kwame and starts the introduction.
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'kwame-introduction', undefined, { timeout: 6000, polling: 25 });
    stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(stats.openingCinematicActive, true, 'clicking Kwame must enter the introduction cutscene');
    assert.equal(stats.cutsceneActive, true, 'Kwame introduction dialogue must be owned by the cutscene layer');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'kwame-mounting', undefined, { timeout: 20000, polling: 25 });
    stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.ok(stats.transitionFadeAlpha > 0, 'Gameplay B must blink into Cinematic C');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.kwameMounted === true, undefined, { timeout: 3000, polling: 25 });
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.cutsceneLine?.includes('Take care, Mohammad'), undefined, { timeout: 10000, polling: 25 });
    assert.equal((await page.evaluate(() => window.__SS_RENDER_STATS__)).kwamePedaling, false, 'Kwame waits mounted but does not pedal during farewell dialogue');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.kwamePedaling === true, undefined, { timeout: 15000, polling: 25 });
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'player-exit', undefined, { timeout: 18000, polling: 25 });
    stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.ok(stats.transitionFadeAlpha > 0, 'Cinematic C must blink into Gameplay C');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.transitionFadeAlpha === 0, undefined, { timeout: 3000, polling: 20 });

    // 6) The farewell handoff auto-guides Mohammad out; the player never needs a continuation click.
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.scene === 1, undefined, { timeout: 12000, polling: 25 });
    stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(stats.scene, 1, 'the right-side exit should advance into the neighborhood');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.cutsceneActive === true && window.__SS_RENDER_STATS__?.transitionFadeAlpha === 0, undefined, { timeout: 5000, polling: 25 });
    stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(stats.cutsceneSpeed, 1, 'the next cutscene must reset playback speed to 1x');
    await page.locator('#cutscene-speed').tap();
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.cutsceneSpeed === 2, undefined, { timeout: 1500, polling: 25 });
    await page.locator('#cutscene-skip').tap();
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.transitionFadeAlpha > 0 && window.__SS_RENDER_STATS__?.transitionSpeed === 2, undefined, { timeout: 2500, polling: 25 });
    stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(stats.transitionSpeed, 2, 'the selected cinematic speed must carry through the canonical blink transition');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.transitionFadeAlpha === 0, undefined, { timeout: 4000, polling: 25 });
    assert.deepEqual(errors, [], 'no browser runtime errors');
    console.log('PASS: low-power pacing and six-beat EP03 stage-one sequence');
    await context.close();
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
