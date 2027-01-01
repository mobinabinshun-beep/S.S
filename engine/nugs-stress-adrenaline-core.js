/*!
 * NUGS Stress & Adrenaline Core — 1.1.0
 * Product-neutral deterministic simulation core.
 * No DOM, browser globals, timers, RAF, renderer, I/O, or external dependencies.
 * All numeric outputs are gameplay/education abstractions, not clinical measurements.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.NUGSStressAdrenalineCore = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const clamp = (value, min, max) => Math.max(min, Math.min(max, Number(value) || 0));
  const DEFAULT_PROFILE = freeze({
    id: 'nugs.default.gameplay', version: '1.0.0', maxDeltaFrames: 2,
    zones: { resistMax: 33.3, escapeMin: 33.4, dangerMin: 66.7, dangerExit: 63.7, escapeExit: 30.4 },
    modes: { criticalThreat: 85, combatThreat: 48, socialPressure: 55, physicalLoad: 48, excitement: 35, releaseFrames: 24 },
    adrenaline: { min: 1, max: 92, threat: .58, physicalLoad: .14, socialPressure: .12, excitement: .16, impact: .12, rise: .075, fall: .035, speedTier2: 25, speedTier3: 50 },
    stress: { threat: .72, socialPressure: .2, physicalLoad: .12, impact: .22, excitement: .08, rise: .055, fall: .028 },
    strain: { onset: 58, multiplier: 1.25, max: 55, rise: .11, fall: .24 },
    performance: { focusStart: 32, focusStress: .62, focusStrain: .24, focusFatigue: .18, focusMin: 20, controlStart: 42, controlStress: .58, controlPhysical: .16, controlStrain: .2, controlFatigue: .22, controlMin: 15 },
    heartRate: { baseline: 94, min: 90, max: 178, adrenaline: .5, stress: .22, physicalLoad: .08, excitement: .04, smoothing: .035 }
  });
  function mergeProfile(base, patch) {
    const out = {};
    Object.keys(base).forEach(key => {
      const source = patch && Object.prototype.hasOwnProperty.call(patch, key) ? patch[key] : undefined;
      out[key] = base[key] && typeof base[key] === 'object' && !Array.isArray(base[key])
        ? mergeProfile(base[key], source && typeof source === 'object' ? source : {})
        : (Number.isFinite(source) || typeof source === 'string' ? source : base[key]);
    });
    return out;
  }
  function assertRanges(group, fields, label) {
    fields.forEach(([key, min, max]) => {
      if (!Number.isFinite(group[key]) || group[key] < min || group[key] > max) {
        throw new RangeError('Invalid profile value: ' + label + '.' + key);
      }
    });
  }
  function normalizeProfile(patch) {
    const p = mergeProfile(DEFAULT_PROFILE, patch || {});
    p.id = String(p.id || DEFAULT_PROFILE.id);
    p.version = String(p.version || DEFAULT_PROFILE.version);
    const z = p.zones, h = p.heartRate;
    if (!(z.resistMax >= 0 && z.resistMax < z.escapeMin && z.escapeMin < z.dangerMin && z.dangerMin <= 100 &&
          z.escapeExit >= 0 && z.escapeExit < z.escapeMin && z.dangerExit >= z.escapeMin && z.dangerExit < z.dangerMin)) {
      throw new RangeError('Invalid profile zone thresholds or hysteresis ordering');
    }
    if (!(h.min >= 30 && h.min <= h.baseline && h.baseline <= h.max && h.max <= 240)) {
      throw new RangeError('Invalid profile heart-rate bounds');
    }
    assertRanges(p.modes, [['criticalThreat',0,100],['combatThreat',0,100],['socialPressure',0,100],['physicalLoad',0,100],['excitement',0,100],['releaseFrames',1,600]], 'modes');
    assertRanges(p.adrenaline, [['min',0,100],['max',0,100],['threat',0,2],['physicalLoad',0,2],['socialPressure',0,2],['excitement',0,2],['impact',0,2],['rise',0,1],['fall',0,1],['speedTier2',0,100],['speedTier3',0,100]], 'adrenaline');
    if (!(p.adrenaline.min <= p.adrenaline.max && p.adrenaline.speedTier2 < p.adrenaline.speedTier3)) throw new RangeError('Invalid profile adrenaline ordering');
    assertRanges(p.stress, [['threat',0,2],['socialPressure',0,2],['physicalLoad',0,2],['impact',0,2],['excitement',0,2],['rise',0,1],['fall',0,1]], 'stress');
    assertRanges(p.strain, [['onset',0,100],['multiplier',0,5],['max',0,100],['rise',0,1],['fall',0,1]], 'strain');
    assertRanges(p.performance, [['focusStart',0,100],['focusStress',0,2],['focusStrain',0,2],['focusFatigue',0,2],['focusMin',0,100],['controlStart',0,100],['controlStress',0,2],['controlPhysical',0,2],['controlStrain',0,2],['controlFatigue',0,2],['controlMin',0,100]], 'performance');
    assertRanges(h, [['adrenaline',0,2],['stress',0,2],['physicalLoad',0,2],['excitement',0,2],['smoothing',0,1]], 'heartRate');
    p.maxDeltaFrames = clamp(p.maxDeltaFrames, .01, 10);
    return freeze(p);
  }
  function freeze(value) {
    if (!value || typeof value !== 'object' || Object.isFrozen(value)) return value;
    Object.keys(value).forEach(key => freeze(value[key]));
    return Object.freeze(value);
  }
  const engine = Object.freeze({
    version: '1.1.0',
    modelVersion: '1.4.0',
    model: 'gameplay-educational-abstraction',
    contract: 'NUGS-STRESS-ADRENALINE-CORE/1',
    defaultProfile: DEFAULT_PROFILE,
    enduranceCeiling: DEFAULT_PROFILE.zones.resistMax,
    escapeFloor: DEFAULT_PROFILE.zones.escapeMin,
    dangerFloor: DEFAULT_PROFILE.zones.dangerMin,
    createState(options = {}) {
      const profile = normalizeProfile(options.profile || options);
      return {
        coreVersion: engine.version, modelVersion: engine.modelVersion,
        profileId: profile.id, profileVersion: profile.version, profile,
        adrenaline: profile.adrenaline.min, heartRate: profile.heartRate.baseline,
        damage: 0, stress: 0, stressZone: 'resist', mode: 0, modeCandidate: 0,
        modeHold: 0, criticalSeconds: 0, beatClock: 0, beatPulse: 0, dead: false,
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
      if (!state.profile) {
        state.profile = normalizeProfile();
        state.profileId = state.profile.id;
        state.profileVersion = state.profile.version;
      }
      const p = state.profile;
      if (!Number.isFinite(state.strain)) state.strain = 0;
      if (!Number.isFinite(state.focus)) state.focus = 100;
      if (!Number.isFinite(state.control)) state.control = 100;
      if (!Number.isFinite(state.performance)) state.performance = 100;
      const step = clamp(Number(dt) || 0, 0, p.maxDeltaFrames), seconds = step / 60;
      const threat = clamp(context.threat ?? (context.critical ? 96 : context.combat ? 56 : 0), 0, 100);
      const physicalLoad = clamp(context.physicalLoad ?? (context.running ? 72 : context.combat ? 28 : 0), 0, 100);
      const socialPressure = clamp(context.socialPressure || 0, 0, 100);
      const excitement = clamp(context.excitement || 0, 0, 100);
      const impact = clamp(context.impact || 0, 0, 100);
      const fatigue = clamp(context.fatigue || 0, 0, 100);
      const m = p.modes;
      const desiredMode = threat >= m.criticalThreat ? 3 : threat >= m.combatThreat || socialPressure >= m.socialPressure ? 2 : physicalLoad >= m.physicalLoad || excitement >= m.excitement ? 1 : 0;
      if (desiredMode >= state.mode) { state.mode = desiredMode; state.modeCandidate = desiredMode; state.modeHold = 0; }
      else if (desiredMode !== state.modeCandidate) { state.modeCandidate = desiredMode; state.modeHold = 0; }
      else { state.modeHold += step; if (state.modeHold >= m.releaseFrames) { state.mode = desiredMode; state.modeHold = 0; } }
      const a = p.adrenaline;
      const adrenalineTarget = clamp(a.min + threat * a.threat + physicalLoad * a.physicalLoad + socialPressure * a.socialPressure + excitement * a.excitement + impact * a.impact, a.min, a.max);
      const adrenalineRate = adrenalineTarget > state.adrenaline ? a.rise : a.fall;
      state.adrenaline = clamp(state.adrenaline + (adrenalineTarget - state.adrenaline) * (1 - Math.exp(-adrenalineRate * step)), 0, 100);
      state.speedMultiplier = state.adrenaline >= a.speedTier3 ? 3 : state.adrenaline >= a.speedTier2 ? 2 : 1;
      const s = p.stress;
      const stressTarget = clamp(threat * s.threat + socialPressure * s.socialPressure + physicalLoad * s.physicalLoad + impact * s.impact + excitement * s.excitement, 0, 100);
      if (threat >= m.criticalThreat) state.criticalSeconds += seconds; else state.criticalSeconds = 0;
      const stressRate = stressTarget > state.stress ? s.rise : s.fall;
      state.stress = clamp(state.stress + (stressTarget - state.stress) * (1 - Math.exp(-stressRate * step)), 0, 100);
      const st = p.strain;
      const strainTarget = clamp(Math.max(0, state.stress - st.onset) * st.multiplier, 0, st.max);
      const strainRate = strainTarget > state.strain ? st.rise : st.fall;
      state.strain = clamp(state.strain + (strainTarget - state.strain) * (1 - Math.exp(-strainRate * seconds)), 0, st.max);
      const z = p.zones;
      if (state.stressZone === 'danger') {
        if (state.stress < z.dangerExit) state.stressZone = state.stress < z.escapeExit ? 'resist' : 'escape';
      } else if (state.stressZone === 'escape') {
        if (state.stress >= z.dangerMin) state.stressZone = 'danger';
        else if (state.stress < z.escapeExit) state.stressZone = 'resist';
      } else if (state.stress >= z.dangerMin) state.stressZone = 'danger';
      else if (state.stress >= z.escapeMin) state.stressZone = 'escape';
      const f = p.performance;
      const focusPenalty = Math.max(0, state.stress - f.focusStart) * f.focusStress + state.strain * f.focusStrain + fatigue * f.focusFatigue;
      const controlPenalty = Math.max(0, state.stress - f.controlStart) * f.controlStress + physicalLoad * f.controlPhysical + state.strain * f.controlStrain + fatigue * f.controlFatigue;
      state.focus = clamp(100 - focusPenalty, f.focusMin, 100);
      state.control = clamp(100 - controlPenalty, f.controlMin, 100);
      state.performance = clamp(state.focus * .55 + state.control * .45, Math.min(f.focusMin, f.controlMin), 100);
      const hr = p.heartRate;
      const hrTarget = clamp(hr.baseline + state.adrenaline * hr.adrenaline + state.stress * hr.stress + physicalLoad * hr.physicalLoad + excitement * hr.excitement, hr.min, hr.max);
      state.heartRate += (hrTarget - state.heartRate) * (1 - Math.exp(-hr.smoothing * step));
      state.beatPulse = Math.max(0, state.beatPulse - step * .12);
      state.beatClock += seconds * 1000;
      const beatMs = 60000 / Math.max(1, state.heartRate);
      if (state.beatClock >= beatMs) { state.beatClock %= beatMs; state.beatPulse = 1; }
      return state;
    }
  });
  return engine;
});
