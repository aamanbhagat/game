// An original piece set, drawn for Shortlist. 45×45 viewBox.
const BASE = '<rect x="10" y="34" width="25" height="4.5" rx="1.6"/>';
const SKIRT = '<path d="M12.5 34l1.8-5.5h16.4l1.8 5.5z"/>';
const SHAPES = {
  p: `${BASE}<path d="M17.2 34c.6-4.4 2.4-7.6 3.4-10.2h3.8c1 2.6 2.8 5.8 3.4 10.2z"/><path d="M18.6 21.2h7.8l-.9 2.8h-6z"/><circle cx="22.5" cy="15.2" r="5"/>`,
  r: `${BASE}<path d="M12 31h21v3H12z"/><path d="M14.6 31l1.2-13h13.4l1.2 13z"/><path d="M12.5 12h20v6h-20z"/><path d="M12.5 7.5h4.6V12h-4.6zM20.2 7.5h4.6V12h-4.6zM27.9 7.5h4.6V12h-4.6z"/><path class="d" d="M16.5 22h12" fill="none"/>`,
  n: `${BASE}<path d="M13.5 34c-.3-5.2 2-8.6 5.2-11.4 1.2-1 1.5-2.4.6-3-2.2 1.2-4.2 2.6-6.6 2.3-2.4-.3-3.4-2.6-2-4.4 2.6-3.4 5.4-5.8 7.4-9.2l.9-3.3 2.3 3c6.6 1 11.7 6.6 11.7 14.6 0 5.4-1.6 8.8-.8 11.4z"/><circle class="d" cx="17.6" cy="12.4" r="1.15"/><path class="d" d="M21.2 8.2c3.6 1.4 6.6 4.6 7.6 9.4" fill="none"/>`,
  b: `${BASE}<path d="M13.8 34c2.2-2.8 4.2-5 4.2-8h9c0 3 2 5.2 4.2 8z"/><rect x="16.2" y="22.8" width="12.6" height="3.4" rx="1.4"/><path d="M22.5 7.6c-6.2 4.8-8.4 9.6-6.6 15.2h13.2c1.8-5.6-.4-10.4-6.6-15.2z"/><circle cx="22.5" cy="6.2" r="2.3"/><path class="d" d="M25 12.4l-4.4 5.4" fill="none"/>`,
  q: `${BASE}${SKIRT}<path d="M14.4 28.5L11 14l5.4 7.6 2.4-11.2 3.7 9.6 3.7-9.6 2.4 11.2L34 14l-3.4 14.5z"/><circle cx="11" cy="12.6" r="2"/><circle cx="18.8" cy="9" r="2"/><circle cx="26.2" cy="9" r="2"/><circle cx="34" cy="12.6" r="2"/><path class="d" d="M15.2 25.2h14.6" fill="none"/>`,
  k: `${BASE}${SKIRT}<path d="M14.4 28.5c-4.4-6-3.6-12.6 2.6-13.6 2.4-.4 4.4 1 5.5 3.2 1.1-2.2 3.1-3.6 5.5-3.2 6.2 1 7 7.6 2.6 13.6z"/><path d="M21.3 3.8h2.4v3h3v2.4h-3V14h-2.4V9.2h-3V6.8h3z"/><path class="d" d="M22.5 18.6v8M15.6 25.2h13.8" fill="none"/>`,
};
const STYLE = {
  w: 'fill="#FBF8F1" stroke="#1C1D21" stroke-width="1.5" stroke-linejoin="round"',
  b: 'fill="#2B2E35" stroke="#0E0F12" stroke-width="1.5" stroke-linejoin="round"',
};
const DETAIL = { w: '#1C1D21', b: '#E9E6DE' };
export function pieceSVG(color, type) {
  const body = SHAPES[type].replace(/class="d"/g, `stroke="${DETAIL[color]}" stroke-width="1.3" stroke-linecap="round" fill-opacity="1" fill="${DETAIL[color]}"`).replace(/fill="\S+" fill="none"/g, 'fill="none"');
  return `<svg viewBox="0 0 45 45" aria-hidden="true" focusable="false"><g ${STYLE[color]}>${body}</g></svg>`;
}
export const NAMES = { p: 'pawn', n: 'knight', b: 'bishop', r: 'rook', q: 'queen', k: 'king' };
export const VALUE = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
