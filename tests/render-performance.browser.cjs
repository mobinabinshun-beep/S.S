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

    // EP03 opening: Sweet rides with the bicycle group -> player investigates the glint -> rider skid -> Kwame interaction -> right exit.
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'investigate-glint', undefined, { timeout: 8000 });
    const canvas = page.locator('#game');
    let bounds = await canvas.boundingBox();
    await page.mouse.click(bounds.x + 520 * bounds.width / 960, bounds.y + 390 * bounds.height / 540);
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'crash-skid' && window.__SS_RENDER_STATS__?.openingSkidT > 0, undefined, { timeout: 8000, polling: 25 });
    let cinematicStats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.ok(cinematicStats.openingSkidT > 0, 'the separate rider must visibly decelerate through a skid phase');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'kwame-dismount' && window.__SS_RENDER_STATS__?.openingKwameDismountT > 0, undefined, { timeout: 14000, polling: 25 });
    cinematicStats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.ok(cinematicStats.openingKwameDismountT > 0, 'Kwame must visibly progress through a distinct dismount transition before helping');
    await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'meet-kwame', undefined, { timeout: 5000 });
    stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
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
