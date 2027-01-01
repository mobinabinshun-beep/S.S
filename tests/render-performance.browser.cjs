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
      window.__SS_LIFECYCLE_EVENTS__ = [];
      window.addEventListener('blur', () => window.__SS_LIFECYCLE_EVENTS__.push({type:'blur',at:performance.now()}));
      window.addEventListener('focus', () => window.__SS_LIFECYCLE_EVENTS__.push({type:'focus',at:performance.now()}));
      document.addEventListener('visibilitychange', () => window.__SS_LIFECYCLE_EVENTS__.push({type:'visibilitychange',hidden:document.hidden,at:performance.now()}));
      window.addEventListener('pagehide', e => window.__SS_LIFECYCLE_EVENTS__.push({type:'pagehide',persisted:e.persisted,at:performance.now()}));
      window.addEventListener('pageshow', e => window.__SS_LIFECYCLE_EVENTS__.push({type:'pageshow',persisted:e.persisted,at:performance.now()}));
      window.addEventListener('resize', () => window.__SS_LIFECYCLE_EVENTS__.push({type:'resize',at:performance.now()}));
      window.addEventListener('orientationchange', () => window.__SS_LIFECYCLE_EVENTS__.push({type:'orientationchange',at:performance.now()}));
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

    // The opening fade must complete, clear the overlay, and automatically hand control to gameplay.
    await page.waitForFunction(() => {
      const s = window.__SS_RENDER_STATS__;
      return s?.scene === 0 && s.openingHandoffCompleted === true &&
        s.openingPhase === 'investigate-glint' && s.transitionFadePhase === null;
    }, undefined, { timeout: 30000, polling: 25 }).catch(async error => {
      const state = await page.evaluate(() => ({stats:window.__SS_RENDER_STATS__,lifecycle:window.__SS_LIFECYCLE_EVENTS__,loopStop:window.__SS_LOOP_STOP_REASON__||null,pauseTrace:window.__SS_PAUSE_TRACE__||null,pagehide:window.__SS_PAGEHIDE_TRACE__||null,hidden:document.hidden,hasFocus:document.hasFocus()}));
      throw new Error(error.message + ' handoff-state=' + JSON.stringify(state) + ' page-errors=' + JSON.stringify(errors));
    });
    const handoffVisual = await page.evaluate(() => {
      const game = document.querySelector('#game').getContext('2d').getImageData(0, 0, 960, 540).data;
      const cinema = document.querySelector('#cinema').getContext('2d').getImageData(0, 0, 960, 540).data;
      let visiblePixels = 0, samples = 0, overlayPixels = 0;
      for (let i = 0; i < game.length; i += 4 * 97) { samples++; if (game[i] + game[i + 1] + game[i + 2] > 45) visiblePixels++; }
      for (let i = 3; i < cinema.length; i += 4 * 97) if (cinema[i] > 8) overlayPixels++;
      return { visibleRatio: visiblePixels / samples, overlayPixels, stats: window.__SS_RENDER_STATS__ };
    });
    assert.ok(handoffVisual.visibleRatio > 0.45, 'gameplay canvas must remain visibly rendered after opening handoff');
    assert.equal(handoffVisual.overlayPixels, 0, 'cinematic fade canvas must be fully transparent after handoff');
    assert.equal(handoffVisual.stats.transitionFadeAlpha, 0, 'fade alpha must be zero after handoff');
    assert.equal(handoffVisual.stats.transitionFadePhase, null, 'no transition phase may remain after handoff');
    assert.equal(handoffVisual.stats.moveTargetActive, false, 'Mohammad must wait for player input after the fade');

    await page.waitForTimeout(1200);
    const idle = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(idle.openingPhase, 'investigate-glint', 'opening glint beat must remain available until player input');
    assert.equal(idle.openingCollisionTriggered, false, 'bicycle collision must not start before player interaction');
    assert.equal(idle.playerX, handoffVisual.stats.playerX, 'Mohammad must not move automatically after the fade');

    const canvasBox = await page.locator('#game').boundingBox();
    assert.ok(canvasBox, 'game canvas must remain available for touch input');
    await page.touchscreen.tap(
      canvasBox.x + canvasBox.width * (480 / 960),
      canvasBox.y + canvasBox.height * (350 / 540)
    );
    await page.waitForFunction(() => {
      const s = window.__SS_RENDER_STATS__;
      return s?.scene === 0 && (s.openingPhase === 'rider-approach' || s.cutsceneActive);
    }, undefined, { timeout: 15000, polling: 25 });
    const progressed = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.ok(progressed.playerX > handoffVisual.stats.playerX, 'player-directed approach must move Mohammad toward the glint');
    assert.deepEqual(errors, [], 'no browser runtime errors');

    console.log('PASS: low-power render pacing, controller-only cinematic UI and player-gated dialogue');
    await context.close();
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
