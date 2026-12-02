// A tiny Web Audio synth: every sound is made in code. Underwater ambience (filtered
// noise and a low drone that deepens with depth), regulator breaths, and short cues.
// The portal's mute and pause act on the AudioContext through its shim; we add our own mute.
export function createAudio(store) {
  let ac = null, master = null, amb = null, muted = !!store.get('muted', false), blocked = () => false;
  const last = {};
  function unlock() {
    if (ac) { if (ac.state === 'suspended' && !blocked()) ac.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : 0.85; master.connect(ac.destination); } catch { ac = null; }
  }
  addEventListener('pointerdown', unlock, true);
  addEventListener('keydown', (e) => { if (e.key !== 'Escape') unlock(); }, true);
  const ok = (name, gap) => { if (!ac || muted || ac.state !== 'running') return false; const t = ac.currentTime; if (gap && last[name] && t - last[name] < gap) return false; last[name] = t; return true; };
  function tone(f, d, type = 'sine', vol = 0.1, when = 0, to = 0, att = 0.01) {
    try { const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.03); } catch { /* ignore */ }
  }
  let nbuf = null;
  const noiseBuf = () => { if (!nbuf) { const n = ac.sampleRate * 2; nbuf = ac.createBuffer(1, n, ac.sampleRate); const a = nbuf.getChannelData(0); let b = 0; for (let i = 0; i < n; i++) { b = b * 0.97 + (Math.random() * 2 - 1) * 0.03; a[i] = (Math.random() * 2 - 1) * 0.5 + b * 6; } } return nbuf; };
  function noise(d, vol, f0, f1, type = 'bandpass', when = 0, q = 1, att = 0.01) {
    try {
      const src = ac.createBufferSource(), flt = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + when;
      src.buffer = noiseBuf(); flt.type = type; flt.Q.value = q; flt.frequency.setValueAtTime(f0, t); flt.frequency.exponentialRampToValueAtTime(f1, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      src.connect(flt); flt.connect(g); g.connect(master); src.start(t, Math.random() * 1.5); src.stop(t + d + 0.05);
    } catch { /* ignore */ }
  }
  function startAmb() {
    if (!ac || amb) return;
    try {
      const src = ac.createBufferSource(); src.buffer = noiseBuf(); src.loop = true;
      const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420; lp.Q.value = 0.6;
      const g = ac.createGain(); g.gain.value = 0.0001;
      const o = ac.createOscillator(); o.type = 'sine'; o.frequency.value = 55; const og = ac.createGain(); og.gain.value = 0.0001;
      const o2 = ac.createOscillator(); o2.type = 'triangle'; o2.frequency.value = 82.4; const og2 = ac.createGain(); og2.gain.value = 0.0001;
      src.connect(lp); lp.connect(g); g.connect(master); o.connect(og); og.connect(master); o2.connect(og2); og2.connect(master);
      src.start(); o.start(); o2.start();
      amb = { src, lp, g, o, og, o2, og2 };
    } catch { amb = null; }
  }
  const sfx = {
    inhale() { if (!ok('inhale', 0.5)) return; noise(0.7, 0.05, 2400, 3600, 'bandpass', 0, 1.4, 0.25); },
    exhale(depth) { if (!ok('exhale', 0.5)) return; for (let i = 0; i < 7; i++) { const f = 260 + Math.random() * 380 - Math.min(depth, 80); tone(f, 0.09, 'sine', 0.05, i * 0.08 + Math.random() * 0.05, f * 1.6); } noise(0.8, 0.04, 500, 260, 'lowpass', 0, 0.7, 0.05); },
    grab() { if (!ok('grab', 0.06)) return; tone(880, 0.12, 'triangle', 0.08); tone(1320, 0.2, 'sine', 0.06, 0.06); },
    heavy() { if (!ok('heavy', 0.1)) return; tone(220, 0.25, 'triangle', 0.1, 0, 160); tone(660, 0.18, 'sine', 0.05, 0.05); },
    bank() { if (!ok('bank', 0.2)) return; [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.35, 'triangle', 0.07, i * 0.09)); },
    pry() { if (!ok('pry', 0.18)) return; noise(0.16, 0.12, 900, 400, 'bandpass', 0, 3); tone(140 + Math.random() * 40, 0.12, 'square', 0.03); },
    open() { if (!ok('open', 0.2)) return; noise(0.5, 0.16, 300, 120, 'lowpass'); [392, 523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, 'sine', 0.06, 0.15 + i * 0.07)); },
    sting() { if (!ok('sting', 0.25)) return; noise(0.25, 0.12, 5000, 2000, 'highpass'); tone(1600, 0.2, 'sawtooth', 0.04, 0, 600); },
    hiss() { if (!ok('hiss', 0.4)) return; noise(0.35, 0.08, 3000, 1500, 'bandpass', 0, 2); },
    bite() { if (!ok('bite', 0.25)) return; tone(110, 0.3, 'sine', 0.3, 0, 50); noise(0.25, 0.2, 800, 200, 'lowpass'); },
    growl() { if (!ok('growl', 2)) return; tone(48, 1.6, 'sawtooth', 0.09, 0, 38, 0.4); tone(51, 1.6, 'sawtooth', 0.07, 0.05, 40, 0.4); noise(1.4, 0.08, 220, 90, 'lowpass', 0, 1, 0.3); },
    roar() { if (!ok('roar', 1.5)) return; tone(70, 0.9, 'sawtooth', 0.14, 0, 40); noise(0.9, 0.15, 500, 120, 'lowpass', 0, 1, 0.08); },
    flare() { if (!ok('flare', 0.3)) return; noise(1.4, 0.1, 6000, 2500, 'highpass', 0, 0.8, 0.02); tone(300, 0.15, 'square', 0.04, 0, 900); },
    lowAir() { if (!ok('lowAir', 0.9)) return; tone(1200, 0.12, 'square', 0.035); tone(1200, 0.12, 'square', 0.035, 0.2); },
    pressure() { if (!ok('pressure', 1.4)) return; tone(70 + Math.random() * 30, 0.7, 'sawtooth', 0.04, 0, 50, 0.15); noise(0.5, 0.05, 300, 100, 'lowpass', 0.1); },
    discover() { if (!ok('discover', 0.8)) return; [440, 554, 659, 880].forEach((f, i) => tone(f, 1.1, 'sine', 0.05, i * 0.16, 0, 0.05)); },
    refill() { if (!ok('refill', 0.3)) return; noise(0.4, 0.05, 1200, 2400, 'bandpass', 0, 1.2, 0.1); },
    full() { if (!ok('full', 0.6)) return; tone(300, 0.2, 'square', 0.03); tone(240, 0.25, 'square', 0.03, 0.12); },
    blackout() { if (!ok('blackout')) return; tone(300, 2, 'sine', 0.12, 0, 60, 0.05); noise(2.2, 0.1, 800, 100, 'lowpass', 0, 1, 0.5); },
    splash() { if (!ok('splash', 0.3)) return; noise(0.8, 0.2, 2500, 400, 'bandpass', 0, 0.6, 0.01); },
    buy() { if (!ok('buy')) return; tone(988, 0.08, 'triangle', 0.06); tone(1318, 0.2, 'triangle', 0.06, 0.08); },
    click() { if (!ok('click', 0.05)) return; tone(720, 0.04, 'triangle', 0.04); },
    lamp() { if (!ok('lamp', 0.1)) return; tone(1500, 0.03, 'square', 0.03); },
  };
  return {
    sfx, unlock,
    get muted() { return muted; },
    setMuted(m) { muted = m; store.set('muted', m); if (master) master.gain.value = m ? 0 : 0.85; },
    setBlocked(f) { blocked = f; },
    /** Ambience follows depth: darker, lower and fuller the deeper you go. */
    ambience(on, depth = 0, cave = false) {
      if (!ac) return; if (on) startAmb(); if (!amb) return;
      const t = ac.currentTime, k = Math.min(1, depth / 90);
      amb.g.gain.setTargetAtTime(on ? 0.05 + k * 0.03 : 0.0001, t, 0.5);
      amb.lp.frequency.setTargetAtTime((cave ? 220 : 520) - k * 300, t, 0.6);
      amb.og.gain.setTargetAtTime(on ? 0.02 + k * 0.05 : 0.0001, t, 0.8); amb.o.frequency.setTargetAtTime(58 - k * 18, t, 1);
      amb.og2.gain.setTargetAtTime(on ? 0.008 + k * 0.012 : 0.0001, t, 0.8);
    },
    suspend() { if (ac && ac.state === 'running') ac.suspend().catch(() => {}); },
    resume() { if (ac && ac.state === 'suspended' && !blocked()) ac.resume().catch(() => {}); },
  };
}
