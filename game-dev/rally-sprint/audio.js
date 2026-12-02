// Every sound is synthesised with Web Audio: an engine made of oscillators
// that follow the revs through a filter and a soft clipper, a turbo whistle,
// tyre squeal, gravel crunch, snow hiss, splashes, wind and rain. The
// portal's mute and pause act on the AudioContext through the shim; we keep our own mute too.
export function createAudio(store) {
  let ac = null, master = null, muted = !!store.get('muted', false), blocked = () => false;
  let nbuf = null, E = null, built = false;
  const last = {};
  function unlock() {
    if (ac) { if (ac.state === 'suspended' && !blocked()) ac.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : 0.85; master.connect(ac.destination); } catch { ac = null; }
  }
  addEventListener('pointerdown', unlock, true);
  addEventListener('keydown', (e) => { if (e.key !== 'Escape') unlock(); }, true);
  const ok = (name, gap) => { if (!ac || muted || ac.state !== 'running') return false; const t = ac.currentTime; if (gap && last[name] && t - last[name] < gap) return false; last[name] = t; return true; };
  function noiseBuf() {
    if (!nbuf) { const n = ac.sampleRate * 2; nbuf = ac.createBuffer(1, n, ac.sampleRate); const a = nbuf.getChannelData(0); for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; }
    return nbuf;
  }
  function loopNoise() { const s = ac.createBufferSource(); s.buffer = noiseBuf(); s.loop = true; s.start(0, Math.random()); return s; }
  function chain(...nodes) { for (let i = 0; i < nodes.length - 1; i++) nodes[i].connect(nodes[i + 1]); return nodes[nodes.length - 1]; }
  function filt(type, f, q = 1) { const b = ac.createBiquadFilter(); b.type = type; b.frequency.value = f; b.Q.value = q; return b; }
  function gain(v = 0) { const g = ac.createGain(); g.gain.value = v; return g; }
  function osc(type, f) { const o = ac.createOscillator(); o.type = type; o.frequency.value = f; o.start(); return o; }
  function build() {
    if (built || !ac) return; built = true;
    try {
      const shaper = ac.createWaveShaper(); const curve = new Float32Array(256); for (let i = 0; i < 256; i++) { const x = i / 128 - 1; curve[i] = Math.tanh(x * 2.2); } shaper.curve = curve;
      const eLP = filt('lowpass', 900, 2.2), eG = gain(0), eMix = gain(1);
      const o1 = osc('sawtooth', 40), o2 = osc('square', 20), o3 = osc('sawtooth', 80), lfo = osc('sine', 7), lfoG = gain(3);
      const g1 = gain(0.5), g2 = gain(0.32), g3 = gain(0.14);
      chain(lfo, lfoG); lfoG.connect(o1.frequency);
      o1.connect(g1); o2.connect(g2); o3.connect(g3); g1.connect(eMix); g2.connect(eMix); g3.connect(eMix);
      chain(eMix, shaper, eLP, eG, master);
      const intake = chain(loopNoise(), filt('bandpass', 400, 1.2), gain(0)); intake.connect(master);
      const turbo = osc('sine', 3000), turboG = gain(0); chain(turbo, turboG, master);
      const squealO = osc('triangle', 1000), squealN = chain(loopNoise(), filt('bandpass', 1700, 6)), squealG = gain(0);
      squealO.connect(squealG); squealN.connect(squealG); squealG.connect(master);
      const crunchLP = filt('lowpass', 1100, 0.7), crunchG = gain(0); chain(loopNoise(), crunchLP, crunchG, master);
      const crunchAM = osc('square', 23), crunchAMG = gain(0); chain(crunchAM, crunchAMG); crunchAMG.connect(crunchG.gain);
      const hissG = gain(0); chain(loopNoise(), filt('bandpass', 2600, 0.6), hissG, master);
      const waterG = gain(0); chain(loopNoise(), filt('lowpass', 700, 1), waterG, master);
      const windF = filt('bandpass', 600, 0.4), windG = gain(0); chain(loopNoise(), windF, windG, master);
      const rainG = gain(0); chain(loopNoise(), filt('highpass', 2600, 0.3), rainG, master);
      E = { o1, o2, o3, eLP, eG, intake, turbo, turboG, squealO, squealG, crunchG, crunchLP, crunchAMG, hissG, waterG, windF, windG, rainG, lastThr: 0, lastGear: 1, boost: 0 };
    } catch { E = null; }
  }
  function tone(f, d, type = 'sine', vol = 0.1, when = 0, to = 0) {
    try { const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.03); } catch { /* ignore */ }
  }
  function noise(d, vol, f0, f1, type = 'bandpass', when = 0, q = 1) {
    try {
      const src = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + when;
      src.buffer = noiseBuf(); fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f0, t); fl.frequency.exponentialRampToValueAtTime(f1, t + d);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      src.connect(fl); fl.connect(g); g.connect(master); src.start(t, Math.random()); src.stop(t + d + 0.02);
    } catch { /* ignore */ }
  }
  const set = (p, v, k = 0.04) => p.setTargetAtTime(v, ac.currentTime, k);
  /** Per-frame engine and tyre state. s: {rpm, red, thr, gear, boost, turbo, speed, tarmacSlide, gravel, snow, water, rain, air, on} */
  function engine(s) {
    if (!ac || ac.state !== 'running') return;
    if (!built) build();
    if (!E) return;
    const on = s.on && !muted;
    const r = s.rpm / s.red, f0 = Math.max(18, s.rpm / 60 * 2);
    set(E.o1.frequency, f0, 0.015); set(E.o2.frequency, f0 * 0.5, 0.015); set(E.o3.frequency, f0 * 2.01, 0.015);
    set(E.eLP.frequency, 380 + 2600 * s.thr * (0.4 + r) + 900 * r, 0.03);
    set(E.eG.gain, on ? 0.05 + 0.08 * s.thr + 0.05 * r : 0, 0.03);
    set(E.intake.gain, on ? s.thr * r * 0.05 : 0, 0.05);
    if (s.turbo) {
      set(E.turbo.frequency, 2200 + s.boost * 3800, 0.08); set(E.turboG.gain, on ? s.boost * 0.012 : 0, 0.06);
      if (E.lastThr > 0.6 && s.thr < 0.2 && s.boost > 0.5 && ok('bov', 0.4)) noise(0.35, 0.09, 5000, 1800, 'highpass', 0, 0.7);
    }
    if (s.gear > E.lastGear && ok('shift', 0.1)) { noise(0.06, 0.08, 1800, 300, 'bandpass', 0, 1.5); E.eG.gain.setValueAtTime(0.02, ac.currentTime); }
    if (E.lastThr > 0.5 && s.thr < 0.1 && r > 0.6 && ok('crackle', 0.15)) for (let i = 0; i < 3; i++) noise(0.04, 0.06, 900, 200, 'lowpass', i * 0.07 + Math.random() * 0.04);
    E.lastThr = s.thr; E.lastGear = s.gear;
    const sp = Math.min(1, s.speed / 40);
    set(E.squealG.gain, on ? Math.min(0.09, s.tarmacSlide * 0.012) : 0, 0.05);
    set(E.squealO.frequency, 950 + Math.sin(ac.currentTime * 13) * 60 + s.tarmacSlide * 20, 0.05);
    set(E.crunchG.gain, on ? Math.min(0.16, s.gravel * (0.03 + sp * 0.09)) : 0, 0.05);
    set(E.crunchAMG.gain, on ? Math.min(0.08, s.gravel * 0.04) : 0, 0.05);
    set(E.crunchLP.frequency, 700 + sp * 1400, 0.1);
    set(E.hissG.gain, on ? Math.min(0.08, s.snow * (0.015 + sp * 0.06)) : 0, 0.05);
    set(E.waterG.gain, on ? Math.min(0.2, s.water * (0.05 + sp * 0.2)) : 0, 0.03);
    set(E.windG.gain, on ? sp * sp * 0.06 : 0, 0.1); set(E.windF.frequency, 400 + sp * 900, 0.2);
    set(E.rainG.gain, s.rain && !muted ? 0.03 : 0, 0.3);
  }
  const sfx = {
    hit(k) { if (!ok('hit', 0.12)) return; const v = Math.min(0.5, 0.08 + k * 0.05); tone(90, 0.25, 'sine', v, 0, 45); noise(0.25, v * 0.8, 1400, 200, 'lowpass'); if (k > 3) noise(0.5, v * 0.4, 4000, 1500, 'bandpass', 0.02, 2); },
    land(k) { if (!ok('land', 0.2)) return; tone(70, 0.2, 'sine', Math.min(0.35, k * 0.08), 0, 40); noise(0.15, Math.min(0.2, k * 0.05), 800, 150, 'lowpass'); },
    splash() { if (!ok('splash', 0.3)) return; noise(0.8, 0.3, 2500, 400, 'bandpass', 0, 0.6); noise(0.5, 0.2, 600, 150, 'lowpass', 0.05); },
    beep(hi) { if (!ok('beep' + hi, 0.2)) return; tone(hi ? 880 : 440, hi ? 0.5 : 0.18, 'square', 0.06); },
    split(good) { if (!ok('split', 0.3)) return; tone(good ? 784 : 523, 0.12, 'triangle', 0.07); tone(good ? 1046 : 392, 0.2, 'triangle', 0.07, 0.1); },
    finish() { if (!ok('finish')) return; [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, 'triangle', 0.08, i * 0.1)); tone(1318, 0.6, 'triangle', 0.06, 0.4); },
    medal(n) { if (!ok('medal')) return; const sc = [[523, 659], [587, 740, 880], [659, 830, 988, 1318]][Math.max(0, n - 1)] || [440]; sc.forEach((f, i) => tone(f, 0.35, 'sine', 0.08, 0.5 + i * 0.12)); },
    unlock() { if (!ok('unlock')) return; [392, 523, 659, 784, 1046].forEach((f, i) => tone(f, 0.25, 'square', 0.04, i * 0.08)); },
    click() { if (!ok('click', 0.04)) return; tone(700, 0.04, 'square', 0.03); },
    reset() { if (!ok('reset', 0.3)) return; tone(300, 0.2, 'sine', 0.06, 0, 600); },
  };
  return {
    sfx, unlock, engine,
    get ctx() { return ac; },
    get muted() { return muted; },
    setMuted(m) { muted = m; store.set('muted', m); if (master) master.gain.value = m ? 0 : 0.85; },
    setBlocked(f) { blocked = f; },
    silence() { if (E && ac) for (const g of [E.eG, E.intake, E.turboG, E.squealG, E.crunchG, E.crunchAMG, E.hissG, E.waterG, E.windG, E.rainG]) g.gain.setTargetAtTime(0, ac.currentTime, 0.02); },
    suspend() { if (ac && ac.state === 'running') ac.suspend().catch(() => {}); },
    resume() { if (ac && ac.state === 'suspended') ac.resume().catch(() => {}); },
  };
}
