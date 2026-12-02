// Every sound is synthesised with Web Audio: a crackling fire bed that
// swells with the fire, wind, water hiss, rotor chop, sirens and radio blips.
// The portal's mute and pause act on the AudioContext through the shim.
export function createAudio(store) {
  let ac = null, master = null, bed = null, muted = !!store.get('muted', false), blocked = () => false;
  const last = {};
  function unlock() {
    if (ac) { if (ac.state === 'suspended' && !blocked()) ac.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : 0.85; master.connect(ac.destination); makeBed(); } catch { ac = null; }
  }
  addEventListener('pointerdown', unlock, true);
  addEventListener('keydown', (e) => { if (e.key !== 'Escape') unlock(); }, true);
  let nbuf = null;
  const noiseBuf = () => { if (!nbuf) { const n = ac.sampleRate * 2; nbuf = ac.createBuffer(1, n, ac.sampleRate); const a = nbuf.getChannelData(0); let b = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; b = 0.97 * b + 0.03 * w; a[i] = w * 0.6 + b * 3; } } return nbuf; };
  // continuous layers: fire roar, crackle and wind
  function makeBed() {
    try {
      const mk = (type, f, q) => { const s = ac.createBufferSource(); s.buffer = noiseBuf(); s.loop = true; const fl = ac.createBiquadFilter(); fl.type = type; fl.frequency.value = f; fl.Q.value = q; const g = ac.createGain(); g.gain.value = 0; s.connect(fl); fl.connect(g); g.connect(master); s.start(); return { g, fl }; };
      bed = { roar: mk('lowpass', 380, 0.7), wind: mk('bandpass', 600, 0.6), hiss: mk('highpass', 2600, 0.5), rotor: mk('lowpass', 160, 1.2) };
    } catch { bed = null; }
  }
  const ok = (name, gap) => { if (!ac || muted || ac.state !== 'running') return false; const t = ac.currentTime; if (gap && last[name] && t - last[name] < gap) return false; last[name] = t; return true; };
  function tone(f, d, type = 'sine', vol = 0.1, when = 0, to = 0) {
    try { const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.03); } catch { /* ignore */ }
  }
  function burst(d, vol, f0, f1, type = 'bandpass', when = 0, q = 1) {
    try {
      const src = ac.createBufferSource(), flt = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + when;
      src.buffer = noiseBuf(); flt.type = type; flt.Q.value = q; flt.frequency.setValueAtTime(f0, t); flt.frequency.exponentialRampToValueAtTime(f1, t + d);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      src.connect(flt); flt.connect(g); g.connect(master); src.start(t, Math.random() * 1.5); src.stop(t + d + 0.02);
    } catch { /* ignore */ }
  }
  const sfx = {
    click() { if (ok('click', 0.03)) tone(880, 0.05, 'triangle', 0.05); },
    select(kind) { if (!ok('select', 0.06)) return; const f = { engine: 520, crew: 600, dozer: 440, heli: 700, bus: 480, police: 760 }[kind] || 560; tone(f, 0.07, 'square', 0.035); tone(f * 1.5, 0.07, 'square', 0.025, 0.06); },
    order() { if (!ok('order', 0.08)) return; tone(660, 0.06, 'triangle', 0.05); tone(990, 0.08, 'triangle', 0.04, 0.05); burst(0.08, 0.04, 3000, 1500, 'bandpass', 0, 3); },
    radio(kind) { if (!ok('radio', 0.25)) return; burst(0.07, 0.05, 2400, 1800, 'bandpass', 0, 4); const f = kind === 'alert' ? 440 : kind === 'warn' ? 620 : kind === 'good' ? 880 : 760; tone(f, 0.09, 'square', 0.03, 0.06); if (kind === 'alert') tone(f * 0.8, 0.12, 'square', 0.03, 0.17); },
    siren() { if (!ok('siren', 1.2)) return; for (let k = 0; k < 3; k++) { tone(720, 0.22, 'triangle', 0.035, k * 0.44, 960); tone(960, 0.22, 'triangle', 0.035, k * 0.44 + 0.22, 720); } },
    drop() { if (!ok('drop', 0.2)) return; burst(1.1, 0.3, 1600, 200, 'lowpass', 0, 0.7); burst(0.6, 0.12, 4000, 900, 'bandpass', 0.15, 1); },
    tanker() { if (!ok('tanker', 0.5)) return; burst(2.6, 0.22, 200, 900, 'bandpass', 0, 1.5); tone(110, 2.4, 'sawtooth', 0.025, 0, 160); },
    ignite() { if (!ok('ignite', 0.4)) return; burst(0.5, 0.15, 900, 300, 'bandpass', 0, 1); },
    thunder() { if (!ok('thunder', 1)) return; burst(1.8, 0.35, 500, 40, 'lowpass', 0, 0.6); },
    house() { if (!ok('house', 0.6)) return; burst(1.2, 0.25, 600, 80, 'lowpass', 0, 0.8); tone(90, 0.8, 'sine', 0.15, 0, 45); },
    win() { if (!ok('win')) return; [523, 659, 784, 1047].forEach((f, k) => tone(f, 0.3, 'triangle', 0.08, k * 0.13)); },
    lose() { if (!ok('lose')) return; [392, 330, 262].forEach((f, k) => tone(f, 0.38, 'triangle', 0.08, k * 0.2)); },
    chop() { if (ok('chop', 0.3)) burst(0.06, 0.06, 1800, 900, 'bandpass', 0, 3); },
  };
  /** Continuous layers follow the scene: fire size, wind, water use, helicopters. */
  function ambience(fire, wind, water, rotor) {
    if (!bed || !ac || muted) return;
    const t = ac.currentTime, set = (p, v) => p.setTargetAtTime(v, t, 0.4);
    set(bed.roar.g.gain, Math.min(0.32, fire * 0.32)); set(bed.roar.fl.frequency, 260 + fire * 500);
    set(bed.wind.g.gain, Math.min(0.12, 0.015 + wind * 0.008)); set(bed.wind.fl.frequency, 420 + wind * 40);
    set(bed.hiss.g.gain, Math.min(0.09, water * 0.05));
    set(bed.rotor.g.gain, Math.min(0.12, rotor * 0.06));
    if (fire > 0.05 && Math.random() < fire * 0.5) burst(0.03 + Math.random() * 0.04, 0.05 + fire * 0.12, 2500 + Math.random() * 3000, 800, 'bandpass', Math.random() * 0.05, 2);
  }
  return {
    sfx, ambience, unlock,
    get muted() { return muted; },
    setMuted(m) { muted = m; store.set('muted', m); if (master) master.gain.value = m ? 0 : 0.85; },
    setBlocked(fn) { blocked = fn; },
    suspend() { if (ac && ac.state === 'running') ac.suspend().catch(() => {}); },
    resume() { if (ac && ac.state === 'suspended' && !blocked()) ac.resume().catch(() => {}); },
    quiet() { if (!bed || !ac) return; const t = ac.currentTime; for (const k of Object.values(bed)) k.g.gain.setTargetAtTime(0, t, 0.2); },
  };
}
