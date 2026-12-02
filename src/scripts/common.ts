import { hmOn, setHm, history, set, K } from './prefs';
import { send, whenActive } from './beacon';

// Theme toggle: follows the system until the visitor chooses (plan §7.7).
const root = document.documentElement;
document.getElementById('theme-btn')?.addEventListener('click', () => {
  const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
  const next = dark ? 'light' : 'dark';
  root.dataset.theme = next;
  set(K.theme, next);
});

// The one switch for history and measurement (plan §8.3).
const sw = document.getElementById('hm-switch');
if (sw) {
  sw.setAttribute('aria-checked', String(hmOn()));
  sw.addEventListener('click', () => {
    const on = sw.getAttribute('aria-checked') !== 'true';
    setHm(on);
    sw.setAttribute('aria-checked', String(on));
    const recent = document.getElementById('recent');
    if (recent && !on) recent.hidden = true;
  });
}

// Page view and Core Web Vitals, only after activation and only when the switch is on.
whenActive(() => {
  if (!hmOn()) return;
  send({ e: 'view' });
  import('web-vitals').then(({ onLCP, onINP, onCLS }) => {
    const report = (m: { name: string; value: number; rating: string }) =>
      send({ e: 'vital', m: m.name, v: Math.round(m.name === 'CLS' ? m.value * 1000 : m.value), r: m.rating });
    onLCP(report);
    onINP(report);
    onCLS(report);
  });
});

// Recently played, kept in this browser only. Rendered at the end of the home page so nothing shifts.
const recent = document.getElementById('recent');
const catalogEl = document.getElementById('sl-catalog');
if (recent && catalogEl && hmOn()) {
  const items = history();
  if (items.length) {
    try {
      const cat: Record<string, { t: string; h: string }> = JSON.parse(catalogEl.textContent || '{}');
      const list = recent.querySelector('ul');
      const tpl = recent.querySelector('template');
      if (list && tpl) {
        for (const it of items.slice(0, 4)) {
          const g = cat[it.s];
          if (!g) continue;
          const node = tpl.content.cloneNode(true) as DocumentFragment;
          const a = node.querySelector('a')!;
          a.href = `/games/${it.s}/`;
          const img = node.querySelector('img')!;
          img.src = `/media/${it.s}/poster-400.avif`;
          img.alt = `${g.t} poster`;
          node.querySelector('.card-t')!.textContent = g.t;
          node.querySelector('.card-h')!.textContent = g.h;
          list.append(node);
        }
        recent.hidden = list.children.length === 0;
      }
    } catch { /* ignore */ }
  }
}
