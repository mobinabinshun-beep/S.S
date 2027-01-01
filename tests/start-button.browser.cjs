const { chromium } = require('playwright');
const assert = require('node:assert/strict');

async function waitForCanvasMotion(page) {
  return page.waitForFunction(async () => {
    const canvas = document.querySelector('#game');
    if (!canvas) return false;
    const ctx = canvas.getContext('2d');
    const sample = () => {
      const w = Math.max(1, canvas.width), h = Math.max(1, canvas.height);
      const d = ctx.getImageData(0, 0, w, h).data;
      let hash = 2166136261;
      for (let i = 0; i < d.length; i += 97) hash = Math.imul(hash ^ d[i], 16777619);
      return hash >>> 0;
    };
    const first = sample();
    await new Promise(resolve => setTimeout(resolve, 700));
    return sample() !== first;
  }, undefined, { timeout: 8000 });
}

(async () => {
  const browser = await chromium.launch({ headless: true });
  const failures = [];
  try {
    for (const mode of [
      { name: 'desktop click', viewport: { width: 1280, height: 800 }, touch: false },
      { name: 'mobile tap', viewport: { width: 390, height: 844 }, touch: true },
      { name: 'click before visibility observer callback', viewport: { width: 1280, height: 800 }, touch: false, delayObserver: true }
    ]) {
      const context = await browser.newContext({ viewport: mode.viewport, hasTouch: mode.touch, isMobile: mode.touch });
      const page = await context.newPage();
      if (mode.delayObserver) {
        await page.addInitScript(() => {
          window.IntersectionObserver = class {
            constructor(callback) { this.callback = callback; this.timer = null; }
            observe(target) {
              this.timer = setTimeout(() => this.callback([{ target, isIntersecting: true, intersectionRatio: 1 }]), 5000);
            }
            disconnect() { clearTimeout(this.timer); }
          };
        });
      }
      page.on('pageerror', error => { failures.push(mode.name + ': ' + error.message); console.error('PAGEERROR ' + mode.name + ': ' + error.stack); });
      page.on('console', msg => { if (msg.type() === 'error') console.error('CONSOLE ' + mode.name + ': ' + msg.text()); });
      await page.addInitScript(() => { window.__SS_TEST_ERRORS__ = []; window.addEventListener('error', e => window.__SS_TEST_ERRORS__.push(e.message)); window.addEventListener('unhandledrejection', e => window.__SS_TEST_ERRORS__.push(String(e.reason))); });
      await page.goto('http://127.0.0.1:4173/', { waitUntil: 'networkidle' });
      await page.locator('#start').waitFor({ state: 'visible' });
      assert.equal(await page.locator('#start').evaluate(el => !!el.closest('.title-banner')), true,
        mode.name + ': START must be hosted by the title banner');
      assert.ok(await page.locator('.title-banner').isVisible(), mode.name + ': title banner must be visible');
      assert.ok(await page.locator('.title-banner-art').evaluate(img => img.complete && img.naturalWidth >= 1200),
        mode.name + ': handcrafted banner asset must load before start');

      if (mode.touch) await page.locator('#start').tap();
      else await page.locator('#start').click();
      try {
        await page.waitForFunction(() => document.querySelector('#overlay')?.classList.contains('hide'), undefined, { timeout: 3000 });
      } catch (error) {
        console.error('START_DIAGNOSTICS ' + mode.name + ': ' + JSON.stringify(await page.evaluate(() => ({ errors: window.__SS_TEST_ERRORS__, overlayClass: document.querySelector('#overlay')?.className, startedFlag: window.started, button: document.querySelector('#start')?.outerHTML }))));
        throw error;
      }
      try { await waitForCanvasMotion(page); }
      catch (error) {
        console.error('MOTION_DIAGNOSTICS ' + mode.name + ': ' + JSON.stringify(await page.evaluate(() => ({ errors: window.__SS_TEST_ERRORS__, overlayClass: document.querySelector('#overlay')?.className, canvasSize: [document.querySelector('#game')?.width, document.querySelector('#game')?.height] }))));
        throw error;
      }
      assert.equal(await page.locator('#overlay').evaluate(el => getComputedStyle(el).display), 'none');
      // A transient focus loss must not silently pause the game or strand a black frame.
      await page.evaluate(() => {
        window.dispatchEvent(new Event('blur'));
        Object.defineProperty(document, 'hidden', { configurable: true, value: true });
        document.dispatchEvent(new Event('visibilitychange'));
        Object.defineProperty(document, 'hidden', { configurable: true, value: false });
        document.dispatchEvent(new Event('visibilitychange'));
      });
      await waitForCanvasMotion(page);
      await context.close();
      console.log('PASS: ' + mode.name);
    }
    assert.deepEqual(failures, [], 'Browser JavaScript errors');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
