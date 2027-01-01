/*!
 * NUGS Stress & Adrenaline Core — 1.0.0
 * Product-neutral deterministic simulation core.
 * No DOM, browser globals, timers, RAF, renderer, I/O, or external dependencies.
 * All numeric outputs are gameplay abstractions, not clinical measurements.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.NUGSStressAdrenalineCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const clamp = (value, min, max) => Math.max(min, Math.min(max, Number(value) || 0));

  const engine = Object.freeze({
    version: '1.0.0',
    model: 'gameplay-educational-abstraction',
    contract: 'NUGS-STRESS-ADRENALINE-CORE/1',
    enduranceCeiling: 33.3,
    escapeFloor: 33.4,
    dangerFloor: 66.7,
    createState() {
      return {
        version: '1.0.0', adrenaline: 1, heartRate: 94, damage: 0, stress: 0,
        stressZone: 'resist', mode: 0, modeCandidate: 0, modeHold: 0,
        criticalSeconds: 0, beatClock: 0, beatPulse: 0, dead: false,
        speedMultiplier: 1, strain: 0, focus: 100, control: 100, performance: 100
      };
    },
    applyDamage(state, amount) {
      if (!state || typeof state !== 'object') return 0;
      state.damage = clamp(state.damage + Math.max(0, Number(amount) || 0), 0, 100);
      return state.damage;
    },
    update(state, dt, context = {}) {
      if (!state || typeof state !== 'object') return null;
      if (!Number.isFinite(state.strain)) state.strain = 0;
      if (!Number.isFinite(state.focus)) state.focus = 100;
      if (!Number.isFinite(state.control)) state.control = 100;
      if (!Number.isFinite(state.performance)) state.performance = 100;
      const step = clamp(Number(dt) || 0, 0, 2), seconds = step / 60;
      const threat = clamp(context.threat ?? (context.critical ? 96 : context.combat ? 56 : 0), 0, 100);
      const physicalLoad = clamp(context.physicalLoad ?? (context.running ? 72 : context.combat ? 28 : 0), 0, 100);
      const socialPressure = clamp(context.socialPressure || 0, 0, 100);
      const excitement = clamp(context.excitement || 0, 0, 100);
      const impact = clamp(context.impact || 0, 0, 100);
      const fatigue = clamp(context.fatigue || 0, 0, 100);
      const desiredMode = threat >= 85 ? 3 : threat >= 48 || socialPressure >= 55 ? 2 : physicalLoad >= 48 || excitement >= 35 ? 1 : 0;
      if (desiredMode >= state.mode) { state.mode = desiredMode; state.modeCandidate = desiredMode; state.modeHold = 0; }
      else if (desiredMode !== state.modeCandidate) { state.modeCandidate = desiredMode; state.modeHold = 0; }
      else { state.modeHold += step; if (state.modeHold >= 24) { state.mode = desiredMode; state.modeHold = 0; } }
      const adrenalineTarget = clamp(1 + threat * .58 + physicalLoad * .14 + socialPressure * .12 + excitement * .16 + impact * .12, 1, 92);
      const adrenalineRate = adrenalineTarget > state.adrenaline ? .075 : .035;
      state.adrenaline = clamp(state.adrenaline + (adrenalineTarget - state.adrenaline) * (1 - Math.exp(-adrenalineRate * step)), 0, 100);
      state.speedMultiplier = state.adrenaline >= 50 ? 3 : state.adrenaline >= 25 ? 2 : 1;
      const stressTarget = clamp(threat * .72 + socialPressure * .2 + physicalLoad * .12 + impact * .22 + excitement * .08, 0, 100);
      if (threat >= 85) state.criticalSeconds += seconds; else state.criticalSeconds = 0;
      const stressRate = stressTarget > state.stress ? .055 : .028;
      state.stress = clamp(state.stress + (stressTarget - state.stress) * (1 - Math.exp(-stressRate * step)), 0, 100);
      const strainTarget = clamp(Math.max(0, state.stress - 58) * 1.25, 0, 55);
      const strainRate = strainTarget > state.strain ? .11 : .24;
      state.strain = clamp(state.strain + (strainTarget - state.strain) * (1 - Math.exp(-strainRate * seconds)), 0, 55);
      if (state.stressZone === 'danger') {
        if (state.stress < 63.7) state.stressZone = state.stress < 30.4 ? 'resist' : 'escape';
      } else if (state.stressZone === 'escape') {
        if (state.stress >= 66.7) state.stressZone = 'danger';
        else if (state.stress < 30.4) state.stressZone = 'resist';
      } else if (state.stress >= 66.7) state.stressZone = 'danger';
      else if (state.stress >= 33.4) state.stressZone = 'escape';
      const focusPenalty = Math.max(0, state.stress - 32) * .62 + state.strain * .24 + fatigue * .18;
      const controlPenalty = Math.max(0, state.stress - 42) * .58 + physicalLoad * .16 + state.strain * .2 + fatigue * .22;
      state.focus = clamp(100 - focusPenalty, 20, 100);
      state.control = clamp(100 - controlPenalty, 15, 100);
      state.performance = clamp(state.focus * .55 + state.control * .45, 15, 100);
      const hrTarget = clamp(94 + state.adrenaline * .5 + state.stress * .22 + physicalLoad * .08 + excitement * .04, 90, 178);
      state.heartRate += (hrTarget - state.heartRate) * (1 - Math.exp(-.035 * step));
      state.beatPulse = Math.max(0, state.beatPulse - step * .12);
      state.beatClock += seconds * 1000;
      const beatMs = 60000 / Math.max(1, state.heartRate);
      if (state.beatClock >= beatMs) { state.beatClock %= beatMs; state.beatPulse = 1; }
      return state;
    }
  });
  return engine;
});
