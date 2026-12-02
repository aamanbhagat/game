// A tiny WebAudio synth: every sound is made in code. The portal's mute and
// pause act on the AudioContext through the shim; we add our own mute too.
export function createAudio(store) {
  let ac = null, master = null, muted = !!store.get('muted', false), musicOn = false, musicTimer = 0, step = 0, nextNote = 0, calm = false, blocked = () => false;
  const last = {};
  function unlock() {
    if (ac) { if (ac.state === 'suspended' && !blocked()) ac.resume().catch(() => {}); return; }
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    try { ac = new AC(); master = ac.createGain(); master.gain.value = muted ? 0 : 0.9; master.connect(ac.destination); } catch { ac = null; }
  }
  addEventListener('pointerdown', unlock, true);
  addEventListener('keydown', (e) => { if (e.key !== 'Escape') unlock(); }, true);
  const ok = (name, gap) => { if (!ac || muted || ac.state !== 'running') return false; const t = ac.currentTime; if (gap && last[name] && t - last[name] < gap) return false; last[name] = t; return true; };
  function tone(f, d, type = 'sine', vol = 0.1, when = 0, to = 0) {
    try { const t = ac.currentTime + when, o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + d);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g); g.connect(master); o.start(t); o.stop(t + d + 0.03); } catch { /* ignore */ }
  }
  let nbuf = null;
  function noise(d, vol, f0, f1, type = 'bandpass', when = 0, q = 1) {
    try {
      if (!nbuf) { const n = ac.sampleRate; nbuf = ac.createBuffer(1, n, n); const a = nbuf.getChannelData(0); for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; }
      const src = ac.createBufferSource(), flt = ac.createBiquadFilter(), g = ac.createGain(), t = ac.currentTime + when;
      src.buffer = nbuf; flt.type = type; flt.Q.value = q; flt.frequency.setValueAtTime(f0, t); flt.frequency.exponentialRampToValueAtTime(f1, t + d);
      g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      src.connect(flt); flt.connect(g); g.connect(master); src.start(t, Math.random() * 0.5); src.stop(t + d + 0.02);
    } catch { /* ignore */ }
  }
  const sfx = {
    crunch(size = 1) { if (!ok('crunch', 0.035)) return; const s = Math.min(3, size); noise(0.12 + s * 0.08, 0.22, 2600 / (1 + s), 300 / (1 + s * 0.5)); tone(180 / (1 + s * 0.4), 0.12 + s * 0.05, 'triangle', 0.12, 0, 60); if (s > 1.5) noise(0.4, 0.18, 400, 70, 'lowpass'); },
    snip() { if (!ok('snip', 0.06)) return; tone(1900, 0.05, 'square', 0.03, 0, 900); },
    chain(n) { if (!ok('chain', 0.05)) return; const sc = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24]; tone(520 * Math.pow(2, sc[Math.min(n, 10)] / 12), 0.1, 'triangle', 0.06); },
    slam() { if (!ok('slam')) return; tone(140, 0.5, 'sine', 0.35, 0, 38); noise(0.55, 0.3, 900, 60, 'lowpass'); tone(70, 0.3, 'square', 0.05, 0, 40); },
    hop() { if (!ok('hop')) return; tone(240, 0.18, 'sine', 0.1, 0, 520); },
    dash() { if (!ok('dash')) return; noise(0.28, 0.2, 500, 3500, 'bandpass', 0, 2); },
    eek() { if (!ok('eek', 0.12)) return; const f = 800 + Math.random() * 500; tone(f, 0.13, 'sine', 0.05, 0, f * 1.8); tone(f * 1.25, 0.1, 'triangle', 0.025, 0.11, f * 2); },
    honk() { if (!ok('honk', 0.3)) return; tone(392, 0.16, 'square', 0.035); tone(494, 0.16, 'square', 0.03); },
    siren() { if (!ok('siren', 0.5)) return; tone(660, 0.32, 'triangle', 0.04, 0, 720); tone(880, 0.32, 'triangle', 0.04, 0.33, 960); },
    chop(v) { if (!ok('chop', 0.07)) return; noise(0.05, 0.05 * v, 300, 120, 'lowpass'); },
    squirt() { if (!ok('squirt', 0.2)) return; noise(0.22, 0.1, 3000, 1200, 'highpass'); },
    splash() { if (!ok('splash', 0.08)) return; noise(0.35, 0.22, 2400, 500, 'bandpass', 0, 0.7); tone(520, 0.12, 'sine', 0.04, 0, 1100); },
    toss() { if (!ok('toss', 0.2)) return; tone(500, 0.25, 'sine', 0.04, 0, 1100); },
    drop() { if (!ok('drop', 0.2)) return; tone(1400, 0.5, 'sine', 0.035, 0, 500); },
    hurt() { if (!ok('hurt', 0.2)) return; tone(330, 0.2, 'square', 0.06, 0, 150); },
    bump() { if (!ok('bump', 0.25)) return; tone(110, 0.15, 'sine', 0.2, 0, 70); noise(0.08, 0.1, 400, 200); },
    net() { if (!ok('net')) return; noise(0.3, 0.15, 1500, 600); tone(300, 0.3, 'sawtooth', 0.04, 0, 200); },
    yum() { if (!ok('yum')) return; [660, 880, 1100].forEach((f, i) => tone(f, 0.12, 'sine', 0.06, i * 0.06)); },
    bonus() { if (!ok('bonus')) return; [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.18, 'triangle', 0.08, i * 0.07)); },
    grow() { if (!ok('grow')) return; [392, 523, 659, 784, 1046].forEach((f, i) => tone(f, 0.28, 'square', 0.05, i * 0.09)); tone(130, 0.8, 'sine', 0.2, 0, 65); },
    alarm() { if (!ok('alarm', 1)) return; tone(880, 0.12, 'square', 0.04); tone(880, 0.12, 'square', 0.04, 0.18); },
    over() { if (!ok('over')) return; [523, 440, 392, 330].forEach((f, i) => tone(f, 0.3, 'triangle', 0.08, i * 0.16)); },
    buy() { if (!ok('buy')) return; tone(988, 0.08, 'square', 0.05); tone(1318, 0.18, 'square', 0.05, 0.08); },
    click() { if (!ok('click', 0.05)) return; tone(700, 0.04, 'square', 0.03); },
  };
  // a light beach groove: walking bass, plucked marimba-ish chords
  const BASS = [0, 0, 7, 0, 5, 5, 7, 4], MEL = [12, 16, 19, 16, 14, 17, 21, 17, 12, 16, 19, 24, 21, 19, 16, 14];
  function music() {
    if (!ac || muted || !musicOn || ac.state !== 'running') return;
    while (nextNote < ac.currentTime + 0.25) {
      const beat = 60 / (calm ? 92 : 116) / 2, t = Math.max(0, nextNote - ac.currentTime);
      const root = [196, 174.6, 220, 164.8][Math.floor(step / 16) % 4];
      if (step % 2 === 0) tone(root / 2 * Math.pow(2, BASS[(step / 2) % 8] / 12), 0.3, 'triangle', calm ? 0.05 : 0.07, t);
      if (step % 4 !== 3 || !calm) tone(root * Math.pow(2, MEL[step % 16] / 12), 0.16, 'sine', calm ? 0.03 : 0.035, t);
      if (!calm && step % 4 === 2) noise(0.04, 0.03, 7000, 5000, 'highpass', t);
      nextNote += beat; step++;
    }
  }
  return {
    sfx, unlock,
    get ctx() { return ac; },
    get muted() { return muted; },
    setMuted(m) { muted = m; store.set('muted', m); if (master) master.gain.value = m ? 0 : 0.9; },
    setBlocked(f) { blocked = f; },
    startMusic(isCalm) { calm = isCalm; musicOn = true; if (ac) nextNote = ac.currentTime + 0.05; clearInterval(musicTimer); musicTimer = setInterval(music, 90); },
    stopMusic() { musicOn = false; clearInterval(musicTimer); musicTimer = 0; },
    suspend() { if (ac && ac.state === 'running') ac.suspend().catch(() => {}); },
    resume() { if (ac && ac.state === 'suspended') ac.resume().catch(() => {}); if (ac) nextNote = ac.currentTime + 0.05; },
  };
}
