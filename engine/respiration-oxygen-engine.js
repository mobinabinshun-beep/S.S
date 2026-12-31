/*!
 * NUGS Respiration & Oxygen Engine — 0.1.1
 * Standalone simulation module. No DOM, canvas, RAF, timers, or renderer ownership.
 * Game values are abstract teaching/gameplay indicators, NOT clinical measurements.
 */
(() => {
  'use strict';
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Number(v) || 0));
  const smooth = (current, target, rate, seconds) =>
    current + (target - current) * (1 - Math.exp(-rate * seconds));

  function createState(config = {}) {
    return {
      version: '0.1.1',
      breathPhase: 0,
      breathsPerMinute: config.restingBreathsPerMinute || 16,
      tidalVolumeIndex: 0.5,
      ventilationIndex: 0.5,
      spo2Sim: 98,
      oxygenReserve: 100,
      energy: 100,
      exertion: 0,
      fatigue: 0,
      perfusionIndex: 1,
      oxygenDeliveryIndex: 1,
      hypoxiaLoad: 0,
      exhausted: false,
      lastBeatPhase: 0
    };
  }

  /*
   * dtFrames is the existing S.S simulation delta (60 frames ≈ 1 second).
   * SpO2 is held near baseline during ordinary healthy exercise; workload
   * primarily increases ventilation and tissue extraction/effort, not arterial
   * saturation loss. Only an explicit scenario hypoxiaLoad changes spo2Sim.
   */
  function update(state, dtFrames, input = {}) {
    if (!state || typeof state !== 'object') return null;
    const seconds = clamp(dtFrames, 0, 2) / 60;
    if (!seconds) return state;

    const moving = !!input.moving;
    const sprinting = !!input.sprinting;
    const combat = !!input.combat;
    const critical = !!input.critical;
    const resting = !moving && !combat && !critical;
    const stress = clamp(input.stress, 0, 100) / 100;
    const adrenaline = clamp(input.adrenaline, 0, 100) / 100;
    const heartRate = clamp(input.heartRate || 94, 45, 220);
    const explicitHypoxia = clamp(input.hypoxiaLoad, 0, 1);

    const workload = clamp(
      (moving ? 0.22 : 0) + (sprinting ? 0.34 : 0) +
      (combat ? 0.48 : 0) + (critical ? 0.24 : 0), 0, 1
    );
    state.exertion = smooth(state.exertion, workload, workload > state.exertion ? 2.4 : 0.72, seconds);

    const breathingTarget = clamp(16 + state.exertion * 23 + stress * 5 + adrenaline * 2, 12, 42);
    state.breathsPerMinute = smooth(state.breathsPerMinute, breathingTarget, 2.1, seconds);
    state.tidalVolumeIndex = smooth(
      state.tidalVolumeIndex,
      clamp(0.48 + state.exertion * 0.55, 0.35, 1.12),
      1.8, seconds
    );
    state.ventilationIndex = clamp((state.breathsPerMinute * state.tidalVolumeIndex) / 18, 0.35, 2.8);
    state.breathPhase = (state.breathPhase + seconds * state.breathsPerMinute / 60) % 1;

    const demand = clamp(state.exertion * 0.72 + stress * 0.12 + adrenaline * 0.08, 0, 1.15);
    const recovery = resting ? 0.48 : 0.05;
    state.energy = clamp(state.energy + (recovery - demand * 0.62) * seconds * 100 / 100, 0, 100);
    state.oxygenReserve = clamp(state.oxygenReserve + (resting ? 0.42 : 0.035) * seconds - demand * 0.42 * seconds - explicitHypoxia * 0.75 * seconds, 0, 100);
    state.fatigue = clamp(100 - state.energy, 0, 100);

    // A simple relative circulation/oxygen-delivery indicator, not a clinical CO/DO2 estimate.
    const circulation = clamp(0.72 + (heartRate - 90) / 260 - stress * 0.12, 0.45, 1.25);
    state.perfusionIndex = smooth(state.perfusionIndex, circulation, 1.2, seconds);

    const spo2Target = clamp(98 - explicitHypoxia * 18, 80, 99);
    state.spo2Sim = smooth(state.spo2Sim, spo2Target, explicitHypoxia > 0 ? 0.12 : 0.025, seconds);
    state.oxygenDeliveryIndex = clamp(
      (state.spo2Sim / 98) * state.perfusionIndex * (0.65 + state.oxygenReserve / 285),
      0, 1.25
    );

    state.exhausted = state.energy <= 0.5 || state.oxygenReserve <= 0.5;
    state.lastBeatPhase = clamp(input.beatPhase, 0, 1);
    return state;
  }

  function applyScenarioHypoxia(state, load) {
    if (!state) return 0;
    state.hypoxiaLoad = clamp(load, 0, 1);
    return state.hypoxiaLoad;
  }

  function reset(state) {
    if (!state) return createState();
    const fresh = createState();
    Object.keys(fresh).forEach(key => { state[key] = fresh[key]; });
    return state;
  }

  window.NUGSRespirationOxygenEngine = Object.freeze({
    version: '0.1.1',
    model: 'gameplay-educational-abstraction',
    createState,
    update,
    applyScenarioHypoxia,
    reset,
    dispose() {}
  });
})();
