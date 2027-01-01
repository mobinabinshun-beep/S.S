/*!
 * NUGS Physiology Interop — 1.0.0
 * Host-clock bridge for optional physiology simulation modules.
 * This bridge owns no physiology, clock, timer, RAF, renderer, or I/O.
 */
(function (root, factory) {
  'use strict';
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.NUGSPhysiologyInterop = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const CONTRACT = 'NUGS-PHYSIOLOGY-ADAPTER/1';
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, Number.isFinite(Number(v)) ? Number(v) : 0));
  function clone(value) {
    if (value === null || typeof value !== 'object') return value;
    if (Array.isArray(value)) return Object.freeze(value.map(clone));
    const out = {};
    Object.keys(value).forEach(key => {
      const v = value[key];
      if (typeof v !== 'function' && typeof v !== 'undefined') out[key] = clone(v);
    });
    return Object.freeze(out);
  }
  function create(options = {}) {
    const maxDeltaFrames = clamp(options.maxDeltaFrames ?? 2, 0.01, 2);
    const modules = new Map();
    const ownedDomains = new Set(Array.isArray(options.ownedDomains) ? options.ownedDomains.map(String) : []);
    let disposed = false;
    function register(adapter) {
      if (disposed) throw new Error('Interop bridge is disposed');
      if (!adapter || typeof adapter.id !== 'string' || !adapter.id.trim()) throw new TypeError('Adapter id is required');
      if (modules.has(adapter.id)) throw new Error('Duplicate physiology adapter: ' + adapter.id);
      const engine = adapter.engine;
      if (!engine || typeof engine.createState !== 'function' || typeof engine.update !== 'function') {
        throw new TypeError('Adapter engine must implement createState() and update(state, dtFrames, input)');
      }
      const domain = String(adapter.domain || adapter.id).trim();
      if (ownedDomains.has(domain)) throw new Error('Physiology domain already has a host owner: ' + domain);
      if (Array.from(modules.values()).some(record => record.domain === domain)) throw new Error('Duplicate physiology domain: ' + domain);
      const state = engine.createState(adapter.config || {});
      if (!state || typeof state !== 'object') throw new TypeError('Adapter createState() must return an object');
      const record = {
        id: adapter.id, domain, version: String(engine.version || 'unversioned'),
        contract: adapter.contract || CONTRACT, engine, state, config: adapter.config || {},
        mapInput: typeof adapter.mapInput === 'function' ? adapter.mapInput : (host => host),
        status: 'ready', lastError: null
      };
      modules.set(record.id, record);
      return state;
    }
    function update(dtFrames, hostContext = {}) {
      if (disposed) return [];
      const dt = clamp(dtFrames, 0, maxDeltaFrames);
      const priorSnapshots = snapshots();
      const results = [];
      for (const record of modules.values()) {
        try {
          const input = record.mapInput(clone(hostContext), priorSnapshots);
          const result = record.engine.update(record.state, dt, input || {});
          if (result && typeof result.then === 'function') throw new TypeError('Async adapters are unsupported inside the deterministic host tick');
          record.status = 'ready'; record.lastError = null;
          results.push({ id: record.id, status: 'updated' });
        } catch (error) {
          record.status = 'error'; record.lastError = String(error && error.message || error);
          results.push({ id: record.id, status: 'error', error: record.lastError });
        }
      }
      return results;
    }
    function snapshots() {
      const out = {};
      for (const record of modules.values()) out[record.id] = clone(record.state);
      return Object.freeze(out);
    }
    function getSnapshot(id) {
      const record = modules.get(id);
      return record ? clone(record.state) : null;
    }
    function list() {
      return Object.freeze(Array.from(modules.values(), r => Object.freeze({
        id: r.id, domain: r.domain, version: r.version, contract: r.contract, status: r.status, lastError: r.lastError
      })));
    }
    function unregister(id) {
      const record = modules.get(id);
      if (!record) return false;
      modules.delete(id);
      if (typeof record.engine.dispose === 'function') record.engine.dispose(record.state);
      return true;
    }
    function reset(id) {
      const record = modules.get(id);
      if (!record) return false;
      if (typeof record.engine.reset === 'function') record.engine.reset(record.state);
      else { const fresh = record.engine.createState(record.config || {}); Object.keys(record.state).forEach(key => delete record.state[key]); Object.assign(record.state, fresh); }
      record.status = 'ready'; record.lastError = null;
      return true;
    }
    function dispose() {
      if (disposed) return;
      for (const id of Array.from(modules.keys())) unregister(id);
      disposed = true;
    }
    return Object.freeze({
      version: '1.0.0', contract: 'NUGS-PHYSIOLOGY-INTEROP/1',
      clockOwner: 'host', ownedDomains: Object.freeze(Array.from(ownedDomains)), maxDeltaFrames, register, update, snapshots, getSnapshot, list, unregister, reset, dispose
    });
  }
  return Object.freeze({ version: '1.0.0', contract: 'NUGS-PHYSIOLOGY-INTEROP/1', adapterContract: CONTRACT, create });
});
