/** Device storage, wrapped so a blocked or missing store never breaks a page (plan §8.3). */
export const K = { theme: 'sl:theme', hm: 'sl:hm', hist: 'sl:hist', last: 'sl:last', plays: 'sl:plays' } as const;

export function get(k: string): string | null {
  try { return localStorage.getItem(k); } catch { return null; }
}
export function set(k: string, v: string) {
  try { localStorage.setItem(k, v); } catch { /* storage blocked */ }
}
export function del(k: string) {
  try { localStorage.removeItem(k); } catch { /* storage blocked */ }
}

/**
 * Default for the "History and measurement" switch. Visitors who appear to be
 * in Europe (by time zone, which is read locally and never sent) start with it
 * off, because not every EEA state exempts audience measurement. Everyone else
 * starts with it on and can turn it off in the footer.
 */
export function hmDefault(): boolean {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
    return !/^(Europe\/|Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)|Arctic\/)/.test(tz);
  } catch {
    return false;
  }
}
export function hmOn(): boolean {
  const v = get(K.hm);
  return v === '1' ? true : v === '0' ? false : hmDefault();
}
export function setHm(on: boolean) {
  set(K.hm, on ? '1' : '0');
  if (!on) {
    del(K.hist);
    del(K.last);
    try { sessionStorage.removeItem(K.plays); } catch { /* ignore */ }
  }
}

export interface HistItem { s: string; t: number }
export function history(): HistItem[] {
  try {
    const v = JSON.parse(get(K.hist) || '[]');
    return Array.isArray(v) ? v.filter((x) => typeof x?.s === 'string').slice(0, 8) : [];
  } catch {
    return [];
  }
}
export function remember(slug: string) {
  if (!hmOn()) return;
  const list = history().filter((x) => x.s !== slug);
  list.unshift({ s: slug, t: Date.now() });
  set(K.hist, JSON.stringify(list.slice(0, 8)));
}
