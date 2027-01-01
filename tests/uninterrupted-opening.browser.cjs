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
          s.moveTargetActive === false;
      }, undefined, { timeout: 30000, polling: 25 });
      const handoff = await page.evaluate(() => window.__SS_RENDER_STATS__);
      assert.equal(handoff.transitionFadeAlpha, 0, profile.name + ': fade must clear before gameplay');
      assert.equal(handoff.moveTargetActive, false, profile.name + ': Mohammad must wait for player input');
      assert.equal(handoff.playerX, 132, profile.name + ': Mohammad must remain at the story handoff position');
      assert.equal(handoff.playerY, 430, profile.name + ': Mohammad must remain at the story handoff position');

      await page.waitForTimeout(1200);
      const idle = await page.evaluate(() => window.__SS_RENDER_STATS__);
      assert.equal(idle.openingPhase, 'investigate-glint', profile.name + ': the glint beat must not auto-advance');
      assert.equal(idle.openingCollisionTriggered, false, profile.name + ': collision must wait for player interaction');

      if (profile.name === 'desktop-low-power') {
        await page.keyboard.down('ArrowRight');
        await page.waitForTimeout(700);
        await page.keyboard.up('ArrowRight');
        const moved = await page.evaluate(() => window.__SS_RENDER_STATS__);
        assert.ok(moved.playerX > 132, profile.name + ': keyboard input must directly move Mohammad');
        assert.equal(moved.openingPhase, 'investigate-glint', profile.name + ': movement alone must not skip the interaction');
      }

      const canvas = await page.locator('#game').boundingBox();
      assert.ok(canvas, profile.name + ': game canvas must be measurable');
      const glintX = canvas.x + canvas.width * (480 / 960);
      const glintY = canvas.y + canvas.height * (350 / 540);
      if (profile.touch) await page.touchscreen.tap(glintX, glintY);
      else await page.mouse.click(glintX, glintY);

      await page.waitForFunction(() => {
        const s = window.__SS_RENDER_STATS__;
        return s?.scene === 0 && s.openingPhase === 'rider-approach';
      }, undefined, { timeout: 20000, polling: 25 });
      const arrival = await page.evaluate(() => ({
        x: window.__SS_RENDER_STATS__?.playerX,
        y: window.__SS_RENDER_STATS__?.playerY
      }));
      assert.ok(Math.hypot(arrival.x - 480, arrival.y - 350) <= 65,
        profile.name + ': player-directed approach must reach the glint interaction radius');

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
      assert.equal(progressed.collision, true, profile.name + ': player interaction must continue into the bicycle collision beat');
      assert.ok(progressed.inputs.length > 0, profile.name + ': player input must be required to advance the glint beat');

      console.log('PASS: player-gated dialogue and scene progression — ' + profile.name + ' — build ' + handoff.build);
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
