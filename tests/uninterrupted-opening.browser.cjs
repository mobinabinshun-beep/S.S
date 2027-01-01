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
      await page.waitForFunction(() => {
        const s = window.__SS_RENDER_STATS__;
        return s?.scene === 0 && s.openingHandoffCompleted === true &&
          s.openingPhase === 'investigate-glint' && s.transitionFadePhase === null &&
          s.moveTargetActive === true;
      }, undefined, { timeout: 30000, polling: 25 });
      const handoff = await page.evaluate(() => window.__SS_RENDER_STATS__);
      assert.equal(handoff.transitionFadeAlpha, 0, profile.name + ': fade must clear before gameplay');
      assert.equal(handoff.moveTargetActive, true, profile.name + ': glint objective must start automatically');
      await page.waitForFunction(() => {
        const s = window.__SS_RENDER_STATS__;
        return s?.scene === 0 && s.openingPhase === 'rider-approach';
      }, undefined, { timeout: 20000, polling: 25 });
      const arrival = await page.evaluate(() => ({
        x: window.__SS_RENDER_STATS__?.playerX,
        y: window.__SS_RENDER_STATS__?.playerY
      }));
      assert.ok(Math.abs(arrival.x - 480) <= 2, profile.name + ': Mohammad must reach the glint X coordinate');
      assert.ok(Math.abs(arrival.y - 350) <= 2, profile.name + ': Mohammad must reach the glint Y coordinate');

      await page.waitForFunction(() => {
        const s = window.__SS_RENDER_STATS__;
        return s?.scene === 0 && s.openingCollisionTriggered === true;
      }, undefined, { timeout: 20000, polling: 25 });
      const progressed = await page.evaluate(() => ({
        scene: window.__SS_RENDER_STATS__?.scene,
        phase: window.__SS_RENDER_STATS__?.openingPhase,
        collision: window.__SS_RENDER_STATS__?.openingCollisionTriggered,
        inputs: window.__SS_TEST_INPUTS__ || []
      }));
      assert.equal(progressed.scene, 0, profile.name + ': opening must remain in scene zero');
      assert.equal(progressed.collision, true, profile.name + ': automatic story progression must reach the collision beat');
      assert.deepEqual(progressed.inputs, [], profile.name + ': no input is required for automatic opening progression');

      console.log('PASS: player-gated dialogue and scene progression — ' + profile.name + ' — build ' + handoff.build);
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
