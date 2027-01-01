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
    const stats = await page.evaluate(() => window.__SS_RENDER_STATS__);
    assert.equal(stats.lowPowerMode, true, 'low-power hardware tier should be detected');
    assert.ok(stats.rafCallbacks <= 65, 'low-power simulation should not update at 60Hz');
    assert.ok(stats.rafCallbacks >= 15, 'low-power simulation should remain responsive');
    const activeSamples = stats.samples.filter(sample => sample.activeMotion);
    assert.ok(activeSamples.length > 0, 'test should capture active gameplay/cutscene frames');
    assert.ok(activeSamples.every(sample => sample.renderIntervalMs === 33.34), 'active low-power rendering should target ~30fps');
    assert.deepEqual(errors, [], 'no browser runtime errors');
    console.log('PASS: low-power simulation pacing and browser runtime');
    await context.close();
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
