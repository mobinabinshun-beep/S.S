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

      if (profile.touch) await page.locator('#start').tap();
      else await page.locator('#start').click();
      await page.waitForFunction(
        () => document.querySelector('#overlay')?.classList.contains('hide'),
        undefined,
        { timeout: 5000 }
      );
      await page.evaluate(() => {
        window.__SS_TEST_INPUTS__ = [];
        for (const type of ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'keydown', 'keyup']) {
          window.addEventListener(type, () => window.__SS_TEST_INPUTS__.push(type), { capture: true });
        }
      });
      await page.waitForFunction(
        () => window.__SS_RENDER_STATS__?.scene === 0 &&
          window.__SS_RENDER_STATS__?.openingPhase === 'investigate-glint',
        undefined,
        { timeout: 30000, polling: 50 }
      );
      const before = await page.evaluate(() => ({
        scene: window.__SS_RENDER_STATS__?.scene,
        phase: window.__SS_RENDER_STATS__?.openingPhase,
        x: window.__SS_RENDER_STATS__?.playerX,
        y: window.__SS_RENDER_STATS__?.playerY,
        moving: window.__SS_RENDER_STATS__?.moveTargetActive,
        build: window.__SS_RENDER_STATS__?.build
      }));
      await page.waitForTimeout(3000);
      const after = await page.evaluate(() => ({
        scene: window.__SS_RENDER_STATS__?.scene,
        phase: window.__SS_RENDER_STATS__?.openingPhase,
        x: window.__SS_RENDER_STATS__?.playerX,
        y: window.__SS_RENDER_STATS__?.playerY,
        moving: window.__SS_RENDER_STATS__?.moveTargetActive,
        cutsceneActive: !!window.__SS_RENDER_STATS__?.cutsceneActive,
        inputs: window.__SS_TEST_INPUTS__ || []
      }));
      assert.equal(before.scene, 0, profile.name + ': opening must remain in scene zero');
      assert.equal(after.scene, before.scene, profile.name + ': scene must not auto-advance');
      assert.equal(after.phase, 'investigate-glint', profile.name + ': opening must wait at the glint objective');
      assert.equal(after.x, before.x, profile.name + ': player position must not be auto-guided');
      assert.equal(after.y, before.y, profile.name + ': player position must not be auto-guided');
      assert.equal(after.moving, false, profile.name + ': no automatic move target may be active');
      assert.equal(after.cutsceneActive, false, profile.name + ': no dialogue should trigger without interaction');
      assert.deepEqual(after.inputs, [], profile.name + ': no input is allowed after START');
      assert.deepEqual(errors, [], profile.name + ': browser runtime must remain error-free');
      console.log('PASS: player-gated dialogue and scene progression — ' + profile.name + ' — build ' + before.build);
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
