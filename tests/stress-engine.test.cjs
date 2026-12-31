'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');

const html = fs.readFileSync(require('node:path').join(__dirname, '..', 'index.html'), 'utf8');
const match = html.match(/const StressEngine=Object\.freeze\(\{[\s\S]*?\n\}\);/);
if (!match) throw new Error('StressEngine source block not found');
const sandbox = { clamp: (value, min, max) => Math.max(min, Math.min(max, Number(value) || 0)) };
vm.runInNewContext(match[0] + '\n;globalThis.engine = StressEngine;', sandbox);
const engine = sandbox.engine;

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
