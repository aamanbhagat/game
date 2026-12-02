// A tiny Web Audio synth: every sound is made in code. A thruster hiss that follows the
// jetpack, a soft ambient pad, and short cues. The portal's mute and pause act on the
// AudioContext through its shim; we add our own mute.
export function createAudio(store) {
  let ac = null, master = null, hiss = null, pad = null, muted = !!store.get('muted', false), blocked = () => false;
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
  const noiseBuf = () => { if (!nbuf) { const n = ac.sampleRate * 2; nbuf = ac.createBuffer(1, n, ac.sampleRate); const a = nbuf.getChannelData(0); for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; } return nbuf; };
  function noise(d, vol, f0, f1, type = 'bandpass', when = 0, q = 1) {
    try { const src = ac.createBufferSource(), flt = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + when;
      src.buffer = noiseBuf(); flt.type = type; flt.Q.value = q; flt.frequency.setValueAtTime(f0, t); flt.frequency.exponentialRampToValueAtTime(f1, t + d);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      src.connect(flt); flt.connect(g); g.connect(master); src.start(t, Math.random()); src.stop(t + d + 0.05); } catch { /* ignore */ }
  }
  function loops() {
    if (!ac || hiss) return;
    try {
      const src = ac.createBufferSource(); src.buffer = noiseBuf(); src.loop = true; const f = ac.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1400; f.Q.value = 0.7; const g = ac.createGain(); g.gain.value = 0.0001;
      src.connect(f); f.connect(g); g.connect(master); src.start(); hiss = { g, f };
      const pg = ac.createGain(); pg.gain.value = 0.0001; pg.connect(master); const oscs = [55, 82.4, 110, 164.8].map((fr, i) => { const o = ac.createOscillator(); o.type = i % 2 ? 'triangle' : 'sine'; o.frequency.value = fr; o.detune.value = (i - 1.5) * 6; const og = ac.createGain(); og.gain.value = [0.5, 0.25, 0.2, 0.08][i]; o.connect(og); og.connect(pg); o.start(); return o; });
      pad = { g: pg, oscs };
    } catch { hiss = null; }
  }
  const sfx = {
    tether() { if (!ok('tether', 0.1)) return; tone(1400, 0.12, 'sawtooth', 0.04, 0, 2600); tone(700, 0.25, 'sine', 0.08, 0.02, 1100); },
    release() { if (!ok('release', 0.1)) return; tone(900, 0.15, 'triangle', 0.06, 0, 400); },
    miss() { if (!ok('miss', 0.2)) return; tone(300, 0.12, 'square', 0.03); },
    deliver() { if (!ok('deliver', 0.15)) return; [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.4, 'triangle', 0.07, i * 0.08)); },
    bump(s = 2) { if (!ok('bump', 0.06)) return; tone(90 + s * 10, 0.18, 'sine', Math.min(0.25, 0.05 + s * 0.03), 0, 50); noise(0.12, Math.min(0.15, s * 0.03), 900, 200, 'lowpass'); },
    hurt() { if (!ok('hurt', 0.3)) return; tone(220, 0.3, 'square', 0.06, 0, 110); },
    break() { if (!ok('break', 0.2)) return; noise(0.5, 0.25, 4000, 800, 'highpass'); [1800, 1500, 2200].forEach((f, i) => tone(f, 0.2, 'triangle', 0.04, i * 0.05)); },
    zap() { if (!ok('zap', 0.2)) return; for (let i = 0; i < 5; i++) noise(0.06, 0.18, 6000, 3000, 'bandpass', i * 0.05, 3); tone(120, 0.3, 'sawtooth', 0.08, 0, 60); },
    burn() { if (!ok('burn', 0.2)) return; noise(0.35, 0.12, 2000, 600, 'bandpass', 0, 2); },
    push() { if (!ok('push', 0.3)) return; tone(80, 0.5, 'sine', 0.3, 0, 35); noise(0.5, 0.25, 1200, 120, 'lowpass'); },
    drone() { if (!ok('drone', 0.3)) return; tone(880, 0.08, 'square', 0.04); tone(1320, 0.12, 'square', 0.04, 0.1); },
    warn() { if (!ok('warn', 0.9)) return; tone(660, 0.25, 'square', 0.035, 0, 520); tone(660, 0.25, 'square', 0.035, 0.35, 520); },
    flare() { if (!ok('flare', 2)) return; noise(2.5, 0.12, 800, 3000, 'bandpass', 0, 0.5); tone(55, 2, 'sawtooth', 0.05, 0, 45, 0.3); },
    lowO2() { if (!ok('lowO2', 1.2)) return; tone(1000, 0.1, 'sine', 0.05); tone(800, 0.12, 'sine', 0.05, 0.15); },
    net() { if (!ok('net', 0.15)) return; tone(400, 0.2, 'sine', 0.04, 0, 600); },
    win() { if (!ok('win')) return; [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.5, 'triangle', 0.08, i * 0.1)); },
    fail() { if (!ok('fail')) return; [392, 330, 262, 196].forEach((f, i) => tone(f, 0.4, 'triangle', 0.07, i * 0.15)); },
    click() { if (!ok('click', 0.05)) return; tone(720, 0.04, 'triangle', 0.04); },
    star(i) { if (!ok('star' + i)) return; tone(880 * Math.pow(1.26, i), 0.35, 'triangle', 0.07); },
  };
  return {
    sfx, unlock,
    get muted() { return muted; },
    setMuted(m) { muted = m; store.set('muted', m); if (master) master.gain.value = m ? 0 : 0.85; },
    setBlocked(f) { blocked = f; },
    /** Thruster hiss follows the jetpack; the pad sits underneath while playing. */
    engine(thrust, playing) { if (!ac) return; loops(); if (!hiss) return; const t = ac.currentTime; hiss.g.gain.setTargetAtTime(muted ? 0.0001 : 0.0001 + thrust * 0.09, t, 0.05); hiss.f.frequency.setTargetAtTime(900 + thrust * 1400, t, 0.1); pad.g.gain.setTargetAtTime(playing && !muted ? 0.05 : 0.0001, t, 1.2); },
    suspend() { if (ac && ac.state === 'running') ac.suspend().catch(() => {}); },
    resume() { if (ac && ac.state === 'suspended' && !blocked()) ac.resume().catch(() => {}); },
  };
}
