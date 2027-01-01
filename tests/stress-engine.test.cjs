'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const engine = require('../engine/nugs-stress-adrenaline-core.js');
const interop = require('../engine/physiology-interop.js');

test('play excitement raises readiness without entering danger', () => {
  const state = engine.createState();
  for (let i = 0; i < 240; i++) engine.update(state, 1, { excitement: 28, physicalLoad: 18 });
  assert.ok(state.adrenaline > 1);
  assert.ok(state.stress < 33.4);
  assert.equal(state.stressZone, 'resist');
});

test('sustained threat raises stress and reduces game performance', () => {
  const state = engine.createState();
  for (let i = 0; i < 720; i++) engine.update(state, 1, {
    threat: 96, physicalLoad: 78, socialPressure: 24, fatigue: 20
  });
  assert.ok(state.stress >= 78);
  assert.equal(state.stressZone, 'danger');
  assert.ok(state.performance < 75);
  assert.ok(state.focus < 100);
  assert.ok(state.control < 100);
  assert.ok(state.heartRate >= 90 && state.heartRate <= 178);
});

test('safe recovery reduces stress and accumulated strain', () => {
  const state = engine.createState();
  for (let i = 0; i < 720; i++) engine.update(state, 1, { threat: 96, physicalLoad: 78 });
  const peakStrain = state.strain;
  for (let i = 0; i < 1800; i++) engine.update(state, 1, { threat: 0, physicalLoad: 0 });
  assert.ok(state.stress < 10);
  assert.ok(state.strain < peakStrain);
  assert.ok(state.performance > 85);
});

test('legacy save states are upgraded safely on first update', () => {
  const legacy = { adrenaline: 30, heartRate: 120, damage: 0, stress: 40,
    stressZone: 'escape', mode: 1, modeCandidate: 1, modeHold: 0,
    criticalSeconds: 0, beatClock: 0, beatPulse: 0, dead: false, speedMultiplier: 2 };
  engine.update(legacy, 1, { combat: true });
  for (const key of ['strain', 'focus', 'control', 'performance']) {
    assert.ok(Number.isFinite(legacy[key]), key + ' should be finite');
  }
});

test('damage remains bounded and existing thresholds remain stable', () => {
  const state = engine.createState();
  assert.equal(engine.applyDamage(state, 125), 100);
  assert.equal(engine.enduranceCeiling, 33.3);
  assert.equal(engine.escapeFloor, 33.4);
  assert.equal(engine.dangerFloor, 66.7);
});

test('reduced control is connected to player movement speed', () => {
  assert.match(html, /const controlFactor=\.82\+\.18\*clamp\(physiology\.control,0,100\)\/100/);
  assert.match(html, /\*controlFactor\*dt/);
});

test('portable core loads without browser globals and runs independently', () => {
  assert.equal(typeof global.window, 'undefined');
  assert.equal(engine.contract, 'NUGS-STRESS-ADRENALINE-CORE/1');
  const state = engine.createState();
  engine.update(state, 1, { threat: 60 });
  assert.ok(state.stress > 0);
});

test('versioned product profiles can adapt zone and heart-rate ranges', () => {
  const state = engine.createState({ profile: {
    id: 'another-game', version: '2.0.0',
    zones: { resistMax: 29, escapeMin: 30, dangerMin: 60, dangerExit: 55, escapeExit: 25 },
    heartRate: { baseline: 70, min: 60, max: 150 }
  }});
  assert.equal(state.profileId, 'another-game');
  assert.equal(state.profileVersion, '2.0.0');
  for (let i = 0; i < 900; i++) engine.update(state, 1, { threat: 90 });
  assert.equal(state.stressZone, 'danger');
  assert.ok(state.heartRate <= 150);
  assert.throws(() => engine.createState({ profile: {
    zones: { resistMax: 40, escapeMin: 30, dangerMin: 60 }
  }}), /Invalid profile zone thresholds/);
  assert.throws(() => engine.createState({ profile: {
    stress: { threat: -1 }
  }}), /Invalid profile value: stress.threat/);
});

test('interop is optional and never owns a clock', () => {
  const bridge = interop.create();
  assert.equal(bridge.clockOwner, 'host');
  assert.deepEqual(bridge.update(1, {}), []);
  assert.deepEqual(bridge.list(), []);
  bridge.dispose();
});

test('all adapters receive the same bounded host delta and read-only prior snapshots', () => {
  const bridge = interop.create({ maxDeltaFrames: 2 });
  const seen = [];
  const plugin = {
    version: 'test-1',
    createState: () => ({ ticks: 0 }),
    update: (state, dt, input) => { state.ticks += dt; state.input = input.value; }
  };
  const state = bridge.register({
    id: 'test.adapter', engine: plugin,
    mapInput: (host, snapshots) => {
      seen.push({ hostFrozen: Object.isFrozen(host), snapshotsFrozen: Object.isFrozen(snapshots) });
      return { value: host.value + (snapshots['test.adapter']?.ticks || 0) };
    }
  });
  bridge.update(8, { value: 3 });
  assert.equal(state.ticks, 2);
  assert.equal(state.input, 3);
  assert.deepEqual(seen[0], { hostFrozen: true, snapshotsFrozen: true });
  const snapshot = bridge.getSnapshot('test.adapter');
  assert.equal(Object.isFrozen(snapshot), true);
  assert.equal(snapshot.ticks, 2);
  assert.throws(() => { snapshot.ticks = 99; }, TypeError);
  bridge.update(1, { value: 3 });
  assert.equal(state.input, 5); // Previous-frame snapshot: deterministic, order-independent coupling.
  assert.equal(bridge.list()[0].status, 'ready');
});

test('one failing adapter does not stop other physiology adapters', () => {
  const bridge = interop.create();
  bridge.register({ id: 'broken', engine: {
    version: 'x', createState: () => ({}), update: () => { throw new Error('fixture failure'); }
  }});
  const goodState = bridge.register({ id: 'healthy', engine: {
    version: 'y', createState: () => ({ n: 0 }), update: (state) => { state.n++; }
  }});
  const results = bridge.update(1, {});
  assert.equal(results[0].status, 'error');
  assert.equal(results[1].status, 'updated');
  assert.equal(goodState.n, 1);
  assert.equal(bridge.list()[0].status, 'error');
});

test('interop enforces one owner per physiology domain', () => {
  const bridge = interop.create({ ownedDomains: ['stress-adrenaline-cardiac'] });
  const plugin = { version: 'domain-1', createState: () => ({}), update: () => {} };
  bridge.register({ id: 'resp-a', domain: 'respiration-oxygen', engine: plugin });
  assert.throws(() => bridge.register({ id: 'resp-b', domain: 'respiration-oxygen', engine: plugin }), /Duplicate physiology domain/);
  assert.throws(() => bridge.register({ id: 'heart-b', domain: 'stress-adrenaline-cardiac', engine: plugin }), /already has a host owner/);
  assert.equal(bridge.list()[0].domain, 'respiration-oxygen');
});

test('adapter reset, unregister and dispose follow the host lifecycle', () => {
  const bridge = interop.create();
  let disposed = false;
  const engineWithLifecycle = {
    version: 'lifecycle-1',
    createState: () => ({ ticks: 0 }),
    update: state => { state.ticks++; },
    dispose: () => { disposed = true; }
  };
  const state = bridge.register({ id: 'lifecycle', engine: engineWithLifecycle });
  bridge.update(1, {});
  assert.equal(state.ticks, 1);
  assert.equal(bridge.reset('lifecycle'), true);
  assert.equal(state.ticks, 0);
  assert.equal(bridge.unregister('lifecycle'), true);
  assert.equal(disposed, true);
  assert.equal(bridge.unregister('lifecycle'), false);
  bridge.dispose();
  assert.throws(() => bridge.register({ id: 'late', engine: engineWithLifecycle }), /disposed/);
});

test('existing respiration simulator plugs into the same bridge', () => {
  const sandbox = { window: {} };
  const respirationSource = fs.readFileSync(path.join(__dirname, '..', 'engine/respiration-oxygen-engine.js'), 'utf8');
  vm.runInNewContext(respirationSource, sandbox);
  const respirationEngine = sandbox.window.NUGSRespirationOxygenEngine;
  const bridge = interop.create();
  const state = bridge.register({
    id: 'nugs.respiration-oxygen', engine: respirationEngine,
    mapInput: host => host
  });
  for (let i = 0; i < 120; i++) bridge.update(1, { moving: true, sprinting: true, stress: 70, adrenaline: 60, heartRate: 140 });
  assert.ok(state.exertion > 0);
  assert.ok(state.breathsPerMinute > 16);
  assert.equal(bridge.list()[0].status, 'ready');
});

test('browser integration loads portable core and bridge before the host runtime', () => {
  assert.match(html, /<script src="\.\/engine\/nugs-stress-adrenaline-core\.js"><\/script>/);
  assert.match(html, /<script src="\.\/engine\/physiology-interop\.js"><\/script>/);
  assert.match(html, /const StressEngine=window\.NUGSStressAdrenalineCore/);
  assert.match(html, /physiologyInterop\.register\(/);
  assert.match(html, /physiologyInterop\.update\(dt,/);
  assert.match(html, /physiologyInterop\.getSnapshot\('nugs\.respiration-oxygen'\)/);
  assert.match(html, /respirationEngine\?physiologyInterop\.register\(/);
  assert.match(html, /energy:100,hypoxiaLoad:0,exhausted:false/);
  assert.doesNotMatch(html, /const StressEngine=Object\.freeze\(/);
});
