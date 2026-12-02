// The portal helper every game here shares: namespaced storage, a polite
// live region, pause reasons (portal, hidden tab, help dialog), a key hook
// that steps aside for dialogs and form controls, reduced motion, and ready().
export function createG(slug) {
  const SL = window.SL;
  const $ = (s, r) => (r || document).querySelector(s);
  const store = {
    get(k, d) { try { const v = localStorage.getItem(slug + ':' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(slug + ':' + k, JSON.stringify(v)); } catch { /* storage unavailable */ } },
    del(k) { try { localStorage.removeItem(slug + ':' + k); } catch { /* storage unavailable */ } },
  };
  const rmq = matchMedia('(prefers-reduced-motion: reduce)');
  const live = $('#live'); let liveT = 0;
  function say(msg) { if (!live) return; clearTimeout(liveT); live.textContent = ''; liveT = setTimeout(() => { live.textContent = msg; }, 60); }
  const reasons = new Set(), onP = [], onR = [];
  const paused = () => reasons.size > 0;
  function pause(r) { const was = paused(); reasons.add(r); if (!was) onP.forEach((f) => f(r)); }
  function resume(r) { if (!reasons.delete(r) || paused()) return; onR.forEach((f) => f()); }
  if (SL) { try { SL.onPause(() => pause('portal')); SL.onResume(() => resume('portal')); } catch { /* no shim */ } }
  addEventListener('sl:pause', () => pause('portal'));
  addEventListener('sl:resume', () => resume('portal'));
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause('hidden'); else resume('hidden'); });
  const help = $('#help');
  let helpFrom = null;
  function openHelp() {
    if (!help || help.open) return;
    helpFrom = document.activeElement;
    if (typeof help.showModal === 'function') help.showModal(); else help.setAttribute('open', '');
    help.scrollTop = 0; const t = $('#helpTitle'); if (t) t.focus();
    pause('help');
  }
  if (help) {
    $('#helpClose')?.addEventListener('click', () => { if (help.close) help.close(); else { help.removeAttribute('open'); resume('help'); } });
    help.addEventListener('close', () => { resume('help'); if (helpFrom && helpFrom.focus) helpFrom.focus({ preventScroll: true }); });
  }
  /** Keys for the game; skipped while a dialog is open or a button/field has the key. */
  function onKey(fn, { mods = false } = {}) {
    addEventListener('keydown', (e) => {
      if ((help && help.open) || (!mods && (e.ctrlKey || e.metaKey || e.altKey))) return;
      const t = e.target, onCtl = !!(t && t.closest && t.closest('button,select,input,a,textarea'));
      if (onCtl && (e.key === ' ' || e.key === 'Enter')) return;
      fn(e);
    });
  }
  let readied = false;
  function ready() { if (readied) return; readied = true; try { if (SL && SL.ready) SL.ready(); } catch { /* ignore */ } }
  return { $, store, say, onKey, ready, openHelp, pause, resume, paused, onPause: (f) => onP.push(f), onResume: (f) => onR.push(f), get reduced() { return rmq.matches; }, reasons };
}
