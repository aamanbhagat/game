/**
 * Shortlist game shim — protocol version 1 (docs/protocol.md).
 *
 * Served by the game host at /__sl/shim.js and inserted by the intake command
 * as the first script of every game's entry page. The game host replaces the
 * token __SL_PORTAL_ORIGINS__ with a JSON array of allowed portal origins.
 *
 * Keep this file small: it is on every game's critical path.
 */
import { onCLS, onINP, onLCP } from 'web-vitals';

(() => {
  const w = window;
  const d = document;
  if (w.SL && w.SL.version) return; // inserted twice: keep the first
  const T0 = performance.now();

  /** @type {string[]} */
  // eslint-disable-next-line no-undef
  const ORIGINS = typeof __SL_PORTAL_ORIGINS__ !== 'undefined' ? __SL_PORTAL_ORIGINS__ : [];
  const parentWin = w.parent;
  const framed = parentWin !== w;

  const originOf = (u) => {
    try {
      return new URL(u).origin;
    } catch {
      return '';
    }
  };
  // Where we post to: the embedding page if it is one of ours, else the first entry.
  let target = ORIGINS[0];
  const anc = location.ancestorOrigins && location.ancestorOrigins[0];
  const ref = originOf(d.referrer);
  if (anc && ORIGINS.includes(anc)) target = anc;
  else if (ORIGINS.includes(ref)) target = ref;

  const post = (type, fields) => {
    if (framed && target) {
      try {
        parentWin.postMessage({ sl: 1, type, ...fields }, target);
      } catch {}
    }
  };

  // ---------------------------------------------------------------- cookies
  // Disabled: getter returns '', setter is a no-op. Patched on the instance and
  // on the prototypes so the raw descriptor cannot be borrowed either.
  const noCookie = { configurable: false, enumerable: true, get: () => '', set() {} };
  for (const o of [w.Document && Document.prototype, w.HTMLDocument && HTMLDocument.prototype]) {
    try {
      if (o && Object.getOwnPropertyDescriptor(o, 'cookie')) Object.defineProperty(o, 'cookie', noCookie);
    } catch {}
  }
  try {
    Object.defineProperty(d, 'cookie', noCookie);
  } catch {}
  // Cookie Store API: writes resolve without effect, reads find nothing.
  const CS = w.CookieStore && CookieStore.prototype;
  if (CS) {
    const none = (v) => () => Promise.resolve(v);
    for (const [k, v] of [['set'], ['delete'], ['get', null], ['getAll', []]]) {
      try {
        Object.defineProperty(CS, k, { configurable: false, writable: false, value: none(v) });
      } catch {}
    }
  }

  // ------------------------------------------------------------------ state
  let muted = false;
  let portalPaused = false;
  let autoPaused = false;
  const isPaused = () => portalPaused || autoPaused;
  const pauseFns = [];
  const resumeFns = [];

  // ------------------------------------------------------------------ audio
  /** @type {Set<AudioContext>} */
  const contexts = new Set();
  const suspendedByUs = new WeakSet();
  const wrapCtx = (Native) => {
    if (!Native || Native.__sl) return Native;
    class SLAudioContext extends Native {
      constructor(...args) {
        super(...args);
        const real = super.destination;
        const g = this.createGain();
        g.gain.value = muted ? 0 : 1;
        g.connect(real);
        // Look enough like an AudioDestinationNode for engines that read it.
        Object.defineProperty(g, 'maxChannelCount', { get: () => real.maxChannelCount });
        this.__slGain = g;
        contexts.add(this);
        if (isPaused() && this.state !== 'closed') {
          suspendedByUs.add(this);
          super.suspend().catch(() => {});
        }
      }
      get destination() {
        return this.__slGain || super.destination;
      }
    }
    SLAudioContext.__sl = 1;
    return SLAudioContext;
  };
  for (const k of ['AudioContext', 'webkitAudioContext']) {
    if (w[k]) {
      try {
        Object.defineProperty(w, k, { configurable: true, writable: true, value: wrapCtx(w[k]) });
      } catch {}
    }
  }
  const setGain = (ctx) => {
    const g = ctx.__slGain;
    if (!g) return;
    const v = muted ? 0 : 1;
    try {
      g.gain.cancelScheduledValues(0);
      g.gain.setValueAtTime(v, ctx.currentTime);
    } catch {}
    g.gain.value = v;
  };

  // ------------------------------------------------------------------ media
  const MP = w.HTMLMediaElement && HTMLMediaElement.prototype;
  /** @type {Set<HTMLMediaElement>} */
  const media = new Set();
  const pausedByUs = new WeakSet();
  const mutedDesc = MP && Object.getOwnPropertyDescriptor(MP, 'muted');
  const own = new WeakMap(); // the game's own wish for .muted
  const applyMute = (el) => {
    if (!own.has(el)) own.set(el, mutedDesc.get.call(el));
    mutedDesc.set.call(el, own.get(el) || muted);
  };
  const track = (el) => {
    if (!media.has(el)) {
      media.add(el);
    }
    if (mutedDesc) applyMute(el);
  };
  if (MP && mutedDesc) {
    Object.defineProperty(MP, 'muted', {
      configurable: true,
      enumerable: true,
      get() {
        return own.has(this) ? own.get(this) : mutedDesc.get.call(this);
      },
      set(v) {
        own.set(this, !!v);
        mutedDesc.set.call(this, !!v || muted);
      },
    });
    const nPlay = MP.play;
    MP.play = function () {
      track(this);
      return nPlay.apply(this, arguments);
    };
  }
  const allMedia = () => {
    for (const el of d.querySelectorAll('audio,video')) track(el);
    return media;
  };

  const setMuted = (m) => {
    muted = !!m;
    for (const c of contexts) setGain(c);
    if (mutedDesc) for (const el of allMedia()) applyMute(el);
  };

  // -------------------------------------------------- requestAnimationFrame
  const nRAF = w.requestAnimationFrame.bind(w);
  const nCAF = w.cancelAnimationFrame.bind(w);
  /** @type {Map<number, FrameRequestCallback>} */
  const held = new Map();
  let heldId = 0;
  w.requestAnimationFrame = (cb) => {
    if (!isPaused()) return nRAF(cb);
    const id = -++heldId;
    held.set(id, cb);
    return id;
  };
  w.cancelAnimationFrame = (id) => {
    if (id < 0) held.delete(id);
    else nCAF(id);
  };

  // ------------------------------------------------------------ pause/resume
  const doPause = () => {
    for (const c of contexts) {
      if (c.state === 'running') {
        suspendedByUs.add(c);
        c.suspend().catch(() => {});
      }
    }
    for (const el of allMedia()) {
      if (!el.paused) {
        pausedByUs.add(el);
        el.pause();
      }
    }
    for (const f of pauseFns) {
      try {
        f();
      } catch {}
    }
    w.dispatchEvent(new Event('sl:pause'));
  };
  const doResume = () => {
    for (const c of contexts) {
      if (suspendedByUs.has(c)) {
        suspendedByUs.delete(c);
        if (c.state === 'suspended') c.resume().catch(() => {});
      }
    }
    for (const el of media) {
      if (pausedByUs.has(el)) {
        pausedByUs.delete(el);
        const p = el.play();
        if (p && p.catch) p.catch(() => {});
      }
    }
    const cbs = [...held.values()];
    held.clear();
    for (const cb of cbs) nRAF(cb);
    for (const f of resumeFns) {
      try {
        f();
      } catch {}
    }
    w.dispatchEvent(new Event('sl:resume'));
  };
  const setPaused = (portal, auto) => {
    const was = isPaused();
    portalPaused = portal;
    autoPaused = auto;
    const now = isPaused();
    if (now && !was) doPause();
    else if (!now && was) doResume();
  };

  // Pause on our own when the game loses focus and the page is hidden.
  d.addEventListener('visibilitychange', () => {
    if (d.visibilityState === 'hidden') setPaused(portalPaused, true);
    else if (autoPaused) setPaused(portalPaused, false);
  });

  // ------------------------------------------------------- portal messages
  w.addEventListener('message', (e) => {
    const m = e.data;
    if (e.source !== parentWin || !ORIGINS.includes(e.origin) || !m || m.sl !== 1) return;
    target = e.origin;
    if (m.type === 'mute') setMuted(m.muted === true);
    else if (m.type === 'pause') setPaused(true, autoPaused);
    else if (m.type === 'resume') setPaused(false, autoPaused);
  });

  // --------------------------------------------------------- Esc-hold exit
  // A timer exits while Esc is still held. The key-up check uses the events'
  // own timestamps, so a hold still counts when a busy game delays the timer.
  let escTimer = 0;
  let escDown = -1; // timeStamp of the first Esc keydown, -1 when not held
  let escSent = false; // exit already sent for this hold
  const escClear = () => {
    clearTimeout(escTimer);
    escTimer = 0;
    escDown = -1;
  };
  const escExit = () => {
    escClear();
    escSent = true;
    post('exit');
  };
  w.addEventListener(
    'keydown',
    (e) => {
      if (e.key !== 'Escape' || escSent || escDown >= 0) return;
      escDown = e.timeStamp;
      escTimer = setTimeout(escExit, 1000);
    },
    true,
  );
  w.addEventListener(
    'keyup',
    (e) => {
      if (e.key !== 'Escape') return;
      const held = !escSent && escDown >= 0 && e.timeStamp - escDown >= 1000;
      escClear();
      escSent = false;
      if (held) post('exit');
    },
    true,
  );
  w.addEventListener('blur', () => {
    escClear();
    escSent = false;
  });

  // ----------------------------------------------------------------- errors
  let errors = 0;
  const reportError = (msg) => {
    if (errors++ < 3) post('error', { message: String(msg || 'Error').slice(0, 200) });
  };
  w.addEventListener('error', (e) => {
    if (e instanceof ErrorEvent) reportError(e.message || (e.error && e.error.message));
  });
  w.addEventListener('unhandledrejection', (e) => {
    const r = e.reason;
    reportError('Unhandled rejection: ' + ((r && r.message) || r));
  });

  // ------------------------------------------------------------------ ready
  let readySent = false;
  const ready = () => {
    if (readySent) return;
    readySent = true;
    post('ready', { ms: Math.round(performance.now() - T0) });
  };
  const afterLoad = () => nRAF(() => nRAF(ready));
  if (d.readyState === 'complete') afterLoad();
  else w.addEventListener('load', afterLoad);

  // ----------------------------------------------------------- web vitals
  const vital = (m) => post('vitals', { name: m.name, value: m.value, rating: m.rating });
  try {
    onINP(vital);
    onCLS(vital);
    onLCP(vital);
  } catch {}

  // ------------------------------------------------------------- window.SL
  w.SL = {
    version: 1,
    ready,
    onPause: (fn) => pauseFns.push(fn),
    onResume: (fn) => resumeFns.push(fn),
    get muted() {
      return muted;
    },
    get paused() {
      return isPaused();
    },
    /** For tests and debugging: effective audio state as the player hears it. */
    debug: () => ({
      gains: [...contexts].map((c) => c.__slGain.gain.value),
      states: [...contexts].map((c) => c.state),
      media: [...allMedia()].map((el) => (mutedDesc ? mutedDesc.get.call(el) : el.muted)),
      held: held.size,
    }),
  };

  post('loading');
})();
