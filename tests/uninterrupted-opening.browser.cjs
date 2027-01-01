const { chromium } = require('playwright');
const assert = require('node:assert/strict');

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const profile of [
      { name: 'desktop-low-power', viewport: { width: 1280, height: 800 }, mobile: false, touch: false },
      { name: 'mobile-portrait-low-power', viewport: { width: 390, height: 844 }, mobile: true, touch: true }
    ]) {
      const context = await browser.newContext({
        viewport: profile.viewport,
        isMobile: profile.mobile,
        hasTouch: profile.touch
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.addInitScript(() => {
        Object.defineProperty(navigator, 'hardwareConcurrency', { configurable: true, get: () => 2 });
        Object.defineProperty(navigator, 'deviceMemory', { configurable: true, get: () => 2 });
      });
      await page.goto('http://127.0.0.1:4173/?profile=1', { waitUntil: 'networkidle' });
      await page.locator('#start').waitFor({ state: 'visible' });

      // The only deliberate input in this test is START. All subsequent story
      // and gameplay-to-cinematic handoffs must complete without player input.
      await page.evaluate(() => {
        window.__SS_TEST_INPUTS__ = [];
        for (const type of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'keydown', 'keyup']) {
          window.addEventListener(type, () => window.__SS_TEST_INPUTS__.push(type), { capture: true });
        }
      });
      if (profile.touch) await page.locator('#start').tap();
      else await page.locator('#start').click();
      await page.waitForFunction(
        () => document.querySelector('#overlay')?.classList.contains('hide'),
        undefined,
        { timeout: 5000 }
      );
      await page.waitForFunction(
        () => window.__SS_RENDER_STATS__?.scene === 1,
        undefined,
        { timeout: 120000, polling: 50 }
      );
      const result = await page.evaluate(() => ({
        scene: window.__SS_RENDER_STATS__?.scene,
        build: window.__SS_RENDER_STATS__?.build,
        inputs: window.__SS_TEST_INPUTS__ || [],
        cutsceneActive: !!window.__SS_RENDER_STATS__?.cutsceneActive
      }));
      assert.equal(result.scene, 1, profile.name + ': opening must hand off to the next playable scene');
      assert.deepEqual(result.inputs, [], profile.name + ': no input is allowed after START');
      assert.deepEqual(errors, [], profile.name + ': browser runtime must remain error-free');
      console.log('PASS: uninterrupted no-input opening — ' + profile.name + ' — build ' + result.build);
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
