import { send, countPlay } from './beacon';
import { remember } from './prefs';

/**
 * Click-to-play facade and play mode (plan §5.2, §7.4). The game iframe does
 * not exist until the visitor taps Play. Protocol: docs/protocol.md.
 */
const root = document.querySelector<HTMLElement>('[data-player]');
if (root) init(root);

function init(root: HTMLElement) {
  const d = root.dataset as Record<string, string>;
  const slug = d.slug, title = d.title;
  // A path (the Vercel demo build) means the game is served from this origin.
  const samePath = d.origin.startsWith('/');
  const origin = samePath ? location.origin : d.origin;
  const src = samePath ? `${d.origin}/` : `${origin}/`;
  const playBtn = root.querySelector<HTMLButtonElement>('[data-act="play"]')!;
  const exitBtn = root.querySelector<HTMLButtonElement>('[data-act="exit"]')!;
  const muteBtn = root.querySelector<HTMLButtonElement>('[data-act="mute"]')!;
  const fsBtn = root.querySelector<HTMLButtonElement>('[data-act="fs"]')!;
  const status = root.querySelector<HTMLElement>('.player-status')!;
  const next = document.getElementById('next');
  let frame: HTMLIFrameElement | null = null;
  let muted = false;
  let scrollY = 0;
  let readyTimer = 0, tenTimer = 0, started = 0;
  let pushed = false;

  if (!document.fullscreenEnabled) fsBtn.hidden = true;

  const post = (msg: object) => frame?.contentWindow?.postMessage({ sl: 1, ...msg }, origin);

  function ready() {
    if (!frame || root.dataset.state !== 'playing' || !('loading' in root.dataset)) return;
    delete root.dataset.loading;
    clearTimeout(readyTimer);
    const { n, b } = countPlay();
    send({ e: 'play_start', g: slug, v: Math.round(performance.now() - started), n, b });
    remember(slug);
    tenTimer = window.setTimeout(() => send({ e: 'played_10s', g: slug }), 10_000);
    if (muted) post({ type: 'mute', muted: true });
    frame.focus();
  }

  function onMessage(e: MessageEvent) {
    if (!frame || e.source !== frame.contentWindow || e.origin !== origin) return;
    const m = e.data;
    if (!m || m.sl !== 1 || typeof m.type !== 'string') return;
    switch (m.type) {
      case 'ready': ready(); break;
      case 'exit': exitBtn.focus(); break;
      case 'vitals':
        if (['INP', 'CLS', 'LCP'].includes(m.name) && typeof m.value === 'number')
          send({ e: 'game_vital', g: slug, m: m.name, v: Math.round(m.name === 'CLS' ? m.value * 1000 : m.value), r: String(m.rating).slice(0, 20) });
        break;
      case 'error': send({ e: 'error', g: slug, m: String(m.message).slice(0, 64) }); break;
    }
  }

  function start() {
    if (frame) return;
    started = performance.now();
    send({ e: 'play_tap', g: slug });
    scrollY = window.scrollY;
    frame = document.createElement('iframe');
    frame.className = 'player-frame';
    frame.title = `${title} (game)`;
    frame.setAttribute('sandbox', d.sandbox);
    frame.setAttribute('allow', d.allow);
    frame.referrerPolicy = 'origin';
    frame.src = src;
    root.style.setProperty('--ar', d.ar);
    root.dataset.state = 'playing';
    root.dataset.loading = '';
    status.textContent = `Loading ${title}…`;
    root.querySelector('.player-bar')!.after(frame);
    document.body.classList.add('playing');
    if (next) next.hidden = true;
    addEventListener('message', onMessage);
    // A build without the shim never says ready; stop showing "Loading" once it has loaded.
    frame.addEventListener('load', () => { readyTimer = window.setTimeout(ready, 4000); }, { once: true });
    history.pushState({ slPlay: slug }, '');
    pushed = true;
    if (matchMedia('(max-width: 1039px), (pointer: coarse)').matches) exitBtn.focus({ preventScroll: true });
  }

  function teardown(showNext = true) {
    if (!frame) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    removeEventListener('message', onMessage);
    clearTimeout(readyTimer);
    clearTimeout(tenTimer);
    frame.remove();
    frame = null;
    root.dataset.state = 'idle';
    delete root.dataset.loading;
    document.body.classList.remove('playing');
    window.scrollTo(0, scrollY);
    if (showNext && next) next.hidden = false;
    playBtn.focus({ preventScroll: true });
    send({ e: 'exit', g: slug });
  }

  function exit() {
    if (pushed && history.state?.slPlay === slug) history.back(); // popstate tears down
    else teardown();
  }

  playBtn.addEventListener('click', start);
  exitBtn.addEventListener('click', exit);
  addEventListener('popstate', () => {
    pushed = false;
    teardown();
  });
  muteBtn.addEventListener('click', () => {
    muted = !muted;
    muteBtn.setAttribute('aria-pressed', String(muted));
    muteBtn.setAttribute('aria-label', muted ? 'Unmute' : 'Mute');
    post({ type: 'mute', muted });
  });
  fsBtn.addEventListener('click', () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else root.requestFullscreen?.().catch(() => {});
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && frame && document.activeElement !== frame && !document.fullscreenElement) exit();
  });
  document.addEventListener('visibilitychange', () => post({ type: document.hidden ? 'pause' : 'resume' }));
  // Keep the page eligible for the back/forward cache: never leave a running frame behind (plan §5.3).
  addEventListener('pagehide', () => teardown(false));
  addEventListener('pageshow', (e) => { if (e.persisted && root.dataset.state === 'playing') teardown(false); });
}
