const { chromium } = require('playwright');
const assert = require('node:assert/strict');

async function waitForCutscene(page) {
  await page.waitForFunction(
    () => window.__SS_RENDER_STATS__?.cutsceneSpeed > 0,
    undefined,
    { timeout: 120000, polling: 50 }
  );
}

async function holdPointer(page, pointerType) {
  await page.evaluate(type => {
    const canvas = document.querySelector('#game');
    const rect = canvas.getBoundingClientRect();
    const event = (name) => new PointerEvent(name, {
      bubbles: true, cancelable: true, pointerId: 71, pointerType: type,
      isPrimary: true, button: 0, clientX: rect.left + rect.width / 2,
      clientY: rect.top + rect.height / 2
    });
    canvas.dispatchEvent(event('pointerdown'));
  }, pointerType);
  await page.waitForFunction(() => window.__SS_RENDER_STATS__?.cutsceneSpeed === 4, undefined, { timeout: 1500 });
  await page.evaluate(() => window.dispatchEvent(new PointerEvent('pointerup', {
    bubbles: true, pointerId: 71, pointerType: 'mouse', isPrimary: true, button: 0
  })));
  await page.waitForFunction(() => window.__SS_RENDER_STATS__?.cutsceneSpeed === 1, undefined, { timeout: 1500 });
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  try {
    for (const mode of [
      { name: 'desktop-keyboard-and-mouse', viewport: { width: 1280, height: 800 }, mobile: false, touch: false, pointer: 'mouse' },
      { name: 'mobile-touch', viewport: { width: 390, height: 844 }, mobile: true, touch: true, pointer: 'touch' }
    ]) {
      const context = await browser.newContext({
        viewport: mode.viewport, isMobile: mode.mobile, hasTouch: mode.touch
      });
      const page = await context.newPage();
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      await page.goto('http://127.0.0.1:4173/?profile=1', { waitUntil: 'networkidle' });
      await page.locator('#start').click();
      await page.waitForFunction(() => window.__SS_RENDER_STATS__?.openingPhase === 'investigate-glint', undefined, { timeout: 30000, polling: 50 });
      // The player deliberately selects the glint; the game must not walk there by itself.
      const gameSize = await page.locator('#game').evaluate(el => ({ width: el.clientWidth, height: el.clientHeight }));
      const glintPoint = { x: gameSize.width * 520 / 960, y: gameSize.height * 390 / 540 };
      if (mode.touch) await page.locator('#game').tap({ position: glintPoint });
      else await page.locator('#game').click({ position: glintPoint });
      await waitForCutscene(page);
      assert.equal(await page.locator('#cutscene-next').count(), 0, mode.name + ': no on-screen next button');
      assert.equal(await page.locator('#cutscene-speed').count(), 0, mode.name + ': no on-screen speed button');
      assert.equal(await page.locator('#cutscene-skip').count(), 0, mode.name + ': no on-screen skip button');

      // A short Space press advances the current line; holding E fast-forwards.
      await page.keyboard.press('Space');
      await page.keyboard.down('e');
      await page.waitForFunction(() => window.__SS_RENDER_STATS__?.cutsceneSpeed === 4, undefined, { timeout: 1500 });
      await page.keyboard.up('e');
      await page.waitForFunction(() => window.__SS_RENDER_STATS__?.cutsceneSpeed === 1, undefined, { timeout: 1500 });

      // A held mouse/touch press uses the same fast-forward contract.
      await holdPointer(page, mode.pointer);
      assert.deepEqual(errors, [], mode.name + ': no runtime errors');
      console.log('PASS: cutscene tap/hold controls — ' + mode.name);
      await context.close();
    }
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
