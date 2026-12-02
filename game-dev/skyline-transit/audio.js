// Gentle synthesised sound: a soft city hum, clicks and thunks for building,
// a chime for new lines and milestones. Mute and the portal's pause act on it.
export function createAudio(store) {
  let ac = null, master = null, muted = !!store.get('muted', false), hum = null, nbuf = null, blocked = () => false;
  const last = {};
  function unlock() {
    if (ac) { if (ac.state === 'suspended' && !blocked()) ac.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : 0.8; master.connect(ac.destination); } catch { ac = null; }
  }
  addEventListener('pointerdown', unlock, true);
  addEventListener('keydown', (e) => { if (e.key !== 'Escape') unlock(); }, true);
  const ok = (n, gap) => { if (!ac || muted || ac.state !== 'running') return false; const t = ac.currentTime; if (gap && last[n] && t - last[n] < gap) return false; last[n] = t; return true; };
  const buf = () => { if (!nbuf) { const n = ac.sampleRate * 2; nbuf = ac.createBuffer(1, n, ac.sampleRate); const a = nbuf.getChannelData(0); for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; } return nbuf; };
  function tone(f, d, type = 'sine', vol = 0.08, when = 0, to = 0) {
    try { const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.03); } catch { /* ignore */ }
  }
  function noise(d, vol, f0, f1, type = 'bandpass', when = 0) {
    try { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + when; s.buffer = buf(); fl.type = type; fl.frequency.setValueAtTime(f0, t); fl.frequency.exponentialRampToValueAtTime(f1, t + d);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(fl); fl.connect(g); g.connect(master); s.start(t, Math.random()); s.stop(t + d + 0.02); } catch { /* ignore */ }
  }
  function ensureHum() {
    if (hum || !ac) return;
    try { const s = ac.createBufferSource(); s.buffer = buf(); s.loop = true; const fl = ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = 380; const g = ac.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(master); s.start(); hum = { g, fl }; } catch { hum = null; }
  }
  const sfx = {
    click() { if (ok('click', 0.04)) tone(880, 0.05, 'triangle', 0.035); },
    build(n = 1) { if (!ok('build', 0.06)) return; tone(220, 0.12, 'triangle', 0.08, 0, 140); noise(0.08, 0.05, 1800, 600); if (n > 6) tone(330, 0.1, 'triangle', 0.04, 0.05); },
    zone() { if (ok('zone', 0.06)) { tone(523, 0.08, 'sine', 0.05); tone(659, 0.1, 'sine', 0.04, 0.05); } },
    bulldoze() { if (ok('dozer', 0.08)) { noise(0.3, 0.12, 900, 120, 'lowpass'); tone(90, 0.2, 'sawtooth', 0.04, 0, 60); } },
    error() { if (ok('err', 0.2)) { tone(220, 0.14, 'square', 0.04); tone(180, 0.16, 'square', 0.035, 0.1); } },
    line() { if (ok('line', 0.3)) [659, 784, 988].forEach((f, i) => tone(f, 0.22, 'sine', 0.06, i * 0.1)); },
    milestone() { if (ok('ms', 0.5)) [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.3, 'triangle', 0.06, i * 0.09)); },
    coin() { if (ok('coin', 0.3)) { tone(988, 0.08, 'square', 0.03); tone(1318, 0.16, 'square', 0.03, 0.07); } },
    stop() { if (ok('stop', 0.05)) tone(740, 0.06, 'sine', 0.05); },
  };
  return {
    sfx, unlock,
    get muted() { return muted; },
    setMuted(m) { muted = m; store.set('muted', m); if (master) master.gain.value = m ? 0 : 0.8; },
    setBlocked(f) { blocked = f; },
    ambience(level) { if (!ac || ac.state !== 'running') return; ensureHum(); if (hum) { hum.g.gain.setTargetAtTime(muted ? 0 : 0.02 + level * 0.05, ac.currentTime, 0.5); hum.fl.frequency.setTargetAtTime(300 + level * 500, ac.currentTime, 0.5); } },
    suspend() { if (ac && ac.state === 'running') ac.suspend().catch(() => {}); },
    resume() { if (ac && ac.state === 'suspended') ac.resume().catch(() => {}); },
  };
}
