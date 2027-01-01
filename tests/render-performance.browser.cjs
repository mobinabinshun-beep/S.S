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
    assert.doesNotMatch(await page.locator('#overlay').textContent(), /click Kwame|lead Mohammad to the right/i, 'entry instructions must not advertise removed manual handoff gates');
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
    assert.match(stats.build, /^0\.\d+\.\d+$/, 'build identifier must follow semantic version format');
    assert.equal(stats.lowPowerMode, true, 'low-power hardware tier should be detected');
    assert.ok(stats.openingCastIds.includes('sweet') && stats.openingCastIds.includes('ryder') && stats.openingCastIds.includes('smoke'), 'opening cast identities must remain stable');
    assert.ok(stats.openingRiderAgeTiers.some(rider => rider.id === 'sweet' && rider.ageTier === 'older-child'), 'Sweet must retain the documented older-child age tier');
    assert.ok(stats.rafCallbacks <= 65, 'low-power simulation should not update at 60Hz');
    assert.ok(stats.rafCallbacks >= 15, 'low-power simulation should remain responsive');
    const activeSamples = stats.samples.filter(sample => sample.activeMotion);
    assert.ok(activeSamples.length > 0, 'test should capture active gameplay/cutscene frames');
    assert.ok(activeSamples.every(sample => sample.renderIntervalMs === 33.34), 'active low-power rendering should target ~30fps');

    // Dialogue and scene progression must now wait for the player.
    await page.waitForFunction(() => {
      const s = window.__SS_RENDER_STATS__;
      return s?.scene === 0 && s.openingPhase === 'investigate-glint';
    }, undefined, { timeout: 30000, polling: 25 }).catch(async error => {
      const state = await page.evaluate(() => ({
        started: window.__SS_RENDER_STATS__?.started,
        scene: window.__SS_RENDER_STATS__?.scene,
        phase: window.__SS_RENDER_STATS__?.openingPhase,
        rider: window.__SS_RENDER_STATS__?.openingRiderPositions,
        x: window.__SS_RENDER_STATS__?.playerX,
        y: window.__SS_RENDER_STATS__?.playerY,
        viewportActive: window.__SS_RENDER_STATS__?.viewportActive,
        raf: window.__SS_RENDER_STATS__?.rafScheduled
      }));
      throw new Error(error.message + ' opening-state=' + JSON.stringify(state));
    });
    const before = await page.evaluate(() => ({
      scene: window.__SS_RENDER_STATS__.scene,
      phase: window.__SS_RENDER_STATS__.openingPhase,
      x: window.__SS_RENDER_STATS__.playerX,
      y: window.__SS_RENDER_STATS__.playerY,
      moving: window.__SS_RENDER_STATS__.moveTargetActive
    }));
    assert.equal(await page.locator('#cutscene-next').count(), 0, 'next-line overlay button must be removed');
    assert.equal(await page.locator('#cutscene-speed').count(), 0, 'speed overlay button must be removed');
    assert.equal(await page.locator('#cutscene-skip').count(), 0, 'skip overlay button must be removed');
    await page.waitForTimeout(2500);
    const after = await page.evaluate(() => ({
      scene: window.__SS_RENDER_STATS__.scene,
      phase: window.__SS_RENDER_STATS__.openingPhase,
      x: window.__SS_RENDER_STATS__.playerX,
      y: window.__SS_RENDER_STATS__.playerY,
      moving: window.__SS_RENDER_STATS__.moveTargetActive,
      active: window.__SS_RENDER_STATS__.cutsceneActive
    }));
    assert.deepEqual(after, { scene: before.scene, phase: before.phase, x: before.x, y: before.y, moving: false, active: false },
      'opening must remain at its first objective until player movement and interaction');
    assert.deepEqual(errors, [], 'no browser runtime errors');
    console.log('PASS: low-power render pacing, controller-only cinematic UI and player-gated dialogue');
    await context.close();
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
