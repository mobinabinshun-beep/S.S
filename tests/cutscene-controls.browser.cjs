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
  await page.evaluate(type => window.dispatchEvent(new PointerEvent('pointerup', {
    bubbles: true, pointerId: 71, pointerType: type, isPrimary: true, button: 0
  })), pointerType);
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
      // Opening gameplay must start automatically after the fade; no glint click is required.
      await waitForCutscene(page);
      const firstLineIndex = await page.evaluate(() => window.__SS_RENDER_STATS__?.cutsceneIndex ?? -1);
      await page.waitForFunction(index => {
        const s = window.__SS_RENDER_STATS__;
        return !!s?.cutsceneActive && s.cutsceneIndex > index;
      }, firstLineIndex, { timeout: 12000, polling: 50 });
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

      // Reload for a fresh cutscene so the keyboard fast-forward above cannot finish it before the pointer test.
      await page.goto('http://127.0.0.1:4173/?profile=1', { waitUntil: 'networkidle' });
      await page.locator('#start').click();
      await waitForCutscene(page);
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
