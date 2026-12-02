// Synthesised sound for Shadow Protocol: soft and running footsteps, doors,
// coins, a takedown thump, hack blips, the "huh?" and "!" stingers, an alarm
// siren, and a low pad that tightens as guards grow suspicious.
export function createAudio(store) {
  let ac = null, master = null, pad = null, muted = !!store.get('muted', false), blocked = () => false;
  const last = {};
  function unlock() {
    if (ac) { if (ac.state === 'suspended' && !blocked()) ac.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : 0.8; master.connect(ac.destination); makePad(); } catch { ac = null; }
  }
  addEventListener('pointerdown', unlock, true);
  addEventListener('keydown', (e) => { if (e.key !== 'Escape') unlock(); }, true);
  let nbuf = null;
  const noiseBuf = () => { if (!nbuf) { const n = ac.sampleRate; nbuf = ac.createBuffer(1, n, n); const a = nbuf.getChannelData(0); for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; } return nbuf; };
  function makePad() {
    try {
      const g = ac.createGain(); g.gain.value = 0; g.connect(master);
      const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 500; f.connect(g);
      const oscs = [55, 82.4, 110.5].map((fr, k) => { const o = ac.createOscillator(); o.type = k === 1 ? 'triangle' : 'sawtooth'; o.frequency.value = fr; const og = ac.createGain(); og.gain.value = k === 1 ? 0.5 : 0.18; o.connect(og); og.connect(f); o.start(); return o; });
      const siren = ac.createOscillator(); siren.type = 'square'; siren.frequency.value = 660; const sg = ac.createGain(); sg.gain.value = 0; const sf = ac.createBiquadFilter(); sf.type = 'bandpass'; sf.frequency.value = 900; siren.connect(sf); sf.connect(sg); sg.connect(master); siren.start();
      pad = { g, f, oscs, siren, sg };
    } catch { pad = null; }
  }
  const ok = (n, gap) => { if (!ac || muted || ac.state !== 'running') return false; const t = ac.currentTime; if (gap && last[n] && t - last[n] < gap) return false; last[n] = t; return true; };
  function tone(f, d, type = 'sine', vol = 0.1, when = 0, to = 0) {
    try { const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d); o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.03); } catch { /* ignore */ }
  }
  function burst(d, vol, f0, f1, type = 'bandpass', when = 0, q = 1) {
    try { const s = ac.createBufferSource(), fl = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + when; s.buffer = noiseBuf(); fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f0, t); fl.frequency.exponentialRampToValueAtTime(f1, t + d); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d); s.connect(fl); fl.connect(g); g.connect(master); s.start(t, Math.random() * 0.5); s.stop(t + d + 0.02); } catch { /* ignore */ }
  }
  const sfx = {
    click() { if (ok('click', 0.03)) tone(900, 0.04, 'triangle', 0.04); },
    step(run) { if (ok('step', run ? 0.2 : 0.32)) burst(0.05, run ? 0.09 : 0.025, run ? 1400 : 900, 300, 'bandpass', 0, 1.5); },
    door() { if (ok('door', 0.3)) { burst(0.25, 0.05, 300, 120, 'lowpass'); tone(180, 0.2, 'triangle', 0.02, 0, 140); } },
    coin() { if (ok('coin', 0.1)) { tone(2400, 0.08, 'square', 0.03); tone(3100, 0.12, 'triangle', 0.03, 0.06); } },
    throw() { if (ok('throw', 0.1)) burst(0.15, 0.04, 2000, 800, 'bandpass', 0, 2); },
    takedown() { if (ok('takedown', 0.2)) { burst(0.2, 0.2, 500, 80, 'lowpass'); tone(110, 0.25, 'sine', 0.15, 0, 50); } },
    suspicious() { if (ok('sus', 0.8)) { tone(520, 0.16, 'triangle', 0.06); tone(700, 0.22, 'triangle', 0.06, 0.12); } },
    spotted() { if (ok('spot', 0.6)) { tone(880, 0.12, 'square', 0.07); tone(1320, 0.3, 'square', 0.07, 0.1); } },
    alarm() { if (ok('alarm', 1)) { tone(440, 0.4, 'sawtooth', 0.06, 0, 880); } },
    hackNode(k) { if (ok('hn', 0.02)) tone(600 + k * 120, 0.08, 'square', 0.04); },
    hackMiss() { if (ok('hm', 0.1)) tone(160, 0.2, 'sawtooth', 0.05, 0, 90); },
    hackDone() { if (ok('hd', 0.3)) [880, 1100, 1320].forEach((f, k) => tone(f, 0.12, 'square', 0.04, k * 0.07)); },
    pickup() { if (ok('pk', 0.1)) { tone(1046, 0.1, 'triangle', 0.06); tone(1568, 0.14, 'triangle', 0.05, 0.08); } },
    hide() { if (ok('hide', 0.2)) burst(0.3, 0.05, 800, 200, 'lowpass'); },
    win() { if (ok('win')) [523, 659, 784, 1047].forEach((f, k) => tone(f, 0.3, 'triangle', 0.07, k * 0.12)); },
    lose() { if (ok('lose')) [392, 311, 233].forEach((f, k) => tone(f, 0.4, 'sawtooth', 0.05, k * 0.2)); },
  };
  /** The pad follows the tension (0..1); the siren sounds while the alarm runs. */
  function mood(tension, alarm) {
    if (!pad || !ac || muted) return;
    const t = ac.currentTime;
    pad.g.gain.setTargetAtTime(0.025 + tension * 0.05, t, 0.6);
    pad.f.frequency.setTargetAtTime(380 + tension * 900, t, 0.6);
    pad.sg.gain.setTargetAtTime(alarm ? 0.022 : 0, t, 0.1);
    if (alarm) pad.siren.frequency.setTargetAtTime((Math.floor(t * 2) % 2) ? 660 : 880, t, 0.02);
  }
  return {
    sfx, mood, unlock, get muted() { return muted; },
    setMuted(m) { muted = m; store.set('muted', m); if (master) master.gain.value = m ? 0 : 0.8; },
    setBlocked(f) { blocked = f; },
    suspend() { if (ac && ac.state === 'running') ac.suspend().catch(() => {}); },
    resume() { if (ac && ac.state === 'suspended' && !blocked()) ac.resume().catch(() => {}); },
    quiet() { if (pad && ac) { pad.g.gain.setTargetAtTime(0, ac.currentTime, 0.1); pad.sg.gain.setTargetAtTime(0, ac.currentTime, 0.05); } },
  };
}
