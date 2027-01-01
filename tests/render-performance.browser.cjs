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
    await page.locator('#start').tap();
    await page.waitForFunction(() => document.querySelector('#overlay')?.classList.contains('hide'));
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.samples?.length >= 12, undefined, { timeout: 5000 });
    await page.keyboard.down('ArrowRight');
    await page.waitForTimeout(500);
    await page.keyboard.up('ArrowRight');
    await page.waitForTimeout(150);
    let stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(stats.lowPowerMode, true, 'low-power hardware tier should be detected');
    assert.ok(stats.openingRiderIds?.includes('sweet'), 'Sweet must be a named member of the opening bicycle group');
    assert.ok(stats.openingRiderAgeTiers?.some(rider => rider.id === 'sweet' && rider.ageTier === 'older-child'), 'Sweet must retain the documented older-child age tier');
    assert.ok(stats.rafCallbacks <= 65, 'low-power simulation should not update at 60Hz');
    assert.ok(stats.rafCallbacks >= 15, 'low-power simulation should remain responsive');
    let activeSamples = stats.samples.filter(sample => sample.activeMotion);
    assert.ok(activeSamples.length > 0, 'test should capture active gameplay/cutscene frames');
    assert.ok(activeSamples.every(sample => sample.renderIntervalMs === 33.34), 'active low-power rendering should target ~30fps');

    // EP03 opening: Sweet/Ryder/Smoke ride together -> glint -> safe Kwame stop -> Ryder/Kwame argument -> Sweet returns -> Smoke dialogue -> Kwame interaction -> right exit.
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'investigate-glint', undefined, { timeout: 8000 });
    const canvas = page.locator('#game');
    let bounds = await canvas.boundingBox();
    await page.mouse.click(bounds.x + 520 * bounds.width / 960, bounds.y + 390 * bounds.height / 540);
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'kwame-arrival', undefined, { timeout: 10000, polling: 25 });
    let arrivalStats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.match(arrivalStats.cutsceneLine, /safe distance.*not collide/i, 'Kwame must stop safely before reaching Mohammad');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'kwame-argument', undefined, { timeout: 16000, polling: 25 });
    let cinematicStats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.deepEqual(cinematicStats.openingCastIds, ['sweet', 'ryder', 'smoke'], 'opening cast identities must remain stable');
    assert.deepEqual([...cinematicStats.openingRiderIds].sort(), ['ryder', 'smoke', 'sweet'], 'Ryder and Smoke stop with Kwame while Sweet remains available to return');
    assert.equal(cinematicStats.openingFallPose, false, 'Mohammad must not be knocked down by a false collision');
    assert.equal(cinematicStats.playerFallen, false, 'the corrected opening has no rider impact or fall');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'sweet-return', undefined, { timeout: 20000, polling: 25 });
    const sweetBefore = await page.evaluate(() => window.__SS_RENDER_STATS__.openingRiderPositions.find(r => r.id === 'sweet')?.x);
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'sweet-mediation', undefined, { timeout: 10000, polling: 25 });
    const sweetAfter = await page.evaluate(() => window.__SS_RENDER_STATS__.openingRiderPositions.find(r => r.id === 'sweet')?.x);
    assert.ok(sweetAfter < sweetBefore, 'Sweet must return from ahead of the group');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.cutsceneLine?.includes('Same old story'), undefined, { timeout: 5000 });
    cinematicStats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.match(cinematicStats.cutsceneLine, /^Smoke:/, 'Smoke must explain that this is a recurring argument to Sweet');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.cutsceneLine?.includes('See you, Kwame'), undefined, { timeout: 5000 });
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'group-departure', undefined, { timeout: 5000 });
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'meet-kwame', undefined, { timeout: 12000 });
    stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.deepEqual(stats.openingRiderIds, [], 'the three riders must be removed after leaving the viewport');
    assert.equal(stats.openingFallPose, false, 'Mohammad remains standing through the encounter');
    bounds = await canvas.boundingBox();
    await page.mouse.click(bounds.x + stats.kwameX * bounds.width / 960, bounds.y + stats.kwameY * bounds.height / 540);
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'player-exit', undefined, { timeout: 12000 });
    await page.keyboard.down('ArrowRight');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.scene === 1, undefined, { timeout: 7000 });
    await page.keyboard.up('ArrowRight');

    stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(stats.scene, 1, 'the right-side exit should advance into the next story scene');
    assert.deepEqual(errors, [], 'no browser runtime errors');
    console.log('PASS: low-power pacing and EP03 opening two-gameplay sequence');
    await context.close();
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
