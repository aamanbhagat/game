/**
 * Static checks for game builds (plan §5.3 intake): external hosts, CDN
 * libraries, other portals' SDKs, document.cookie writes, eval.
 *
 * Findings: { level: 'error'|'warn', code, file, line, text }
 */

/** Hosts whose URLs are XML namespaces / DTD identifiers, never fetched. */
const NAMESPACE_HOSTS = new Set(['www.w3.org', 'w3.org']);

export const CDN_HOSTS = [
  'cdnjs.cloudflare.com', 'cdn.jsdelivr.net', 'fastly.jsdelivr.net', 'unpkg.com', 'ajax.googleapis.com',
  'code.jquery.com', 'cdn.skypack.dev', 'esm.sh', 'ga.jspm.io', 'jspm.dev', 'cdn.babylonjs.com',
  'cdn.socket.io', 'fonts.googleapis.com', 'fonts.gstatic.com', 'use.fontawesome.com', 'kit.fontawesome.com',
  'stackpath.bootstrapcdn.com', 'maxcdn.bootstrapcdn.com', 'cdn.tailwindcss.com', 'pixijs.download',
  'cdn.phaser.io', 'threejs.org', 'cdn.rawgit.com', 'rawcdn.githack.com', 'raw.githubusercontent.com',
];

/** Other portals' SDKs and ad/analytics loaders. `host` matches script URLs; `global` matches code. */
export const SDKS = [
  { name: 'Poki', host: /(^|\.)poki(-cdn)?\.com$|poki-sdk/i, global: /\bPokiSDK\b/ },
  { name: 'CrazyGames', host: /(^|\.)crazygames\.com$/i, global: /\bCrazyGames\s*\.\s*SDK\b|\bCrazySDK\b/ },
  { name: 'GameDistribution', host: /(^|\.)gamedistribution\.com$/i, global: /\bgdsdk\b|\bGD_OPTIONS\b/ },
  { name: 'GameMonetize', host: /(^|\.)gamemonetize\.com$/i, global: /\bsdk_gm\b|\bSDK_OPTIONS\b/ },
  { name: 'Playgama', host: /(^|\.)playgama\.com$/i, global: /\bplaygama\b|\bbridge\.platform\b/i },
  { name: 'Y8 / ID.net', host: /(^|\.)(y8\.com|id\.net)$/i, global: /\bID\.(init|login)\b/ },
  { name: 'GamePix', host: /(^|\.)gamepix\.com$/i, global: /\bGamePix\b/ },
  { name: 'Yandex Games', host: /(^|\.)yandex\.(ru|com|net)$/i, global: /\bYaGames\b/ },
  { name: 'Famobi', host: /(^|\.)famobi\.com$/i, global: /\bfamobi\b/i },
  { name: 'Kongregate', host: /(^|\.)kongregate\.com$/i, global: /\bkongregateAPI\b/ },
  { name: 'Newgrounds', host: /(^|\.)newgrounds\.(com|io)$/i, global: /\bNewgroundsIO\b/ },
  { name: 'Lagged', host: /(^|\.)lagged\.com$/i, global: /\bLaggedAPI\b/ },
  { name: 'Wortal / GameSnacks', host: /(^|\.)(wortal\.ai|gamesnacks\.com)$/i, global: /\bWortal\b|\bGameSnacks\b/ },
  { name: 'Facebook Instant Games', host: /(^|\.)(facebook\.net|facebook\.com)$/i, global: /\bFBInstant\b/ },
  { name: 'Coolmath', host: /(^|\.)coolmathgames\.com$/i, global: /\bcoolmathCallStart\b/ },
  { name: 'AdinPlay', host: /(^|\.)adinplay\.com$/i, global: /\baiptag\b/ },
  { name: 'Google IMA / AdSense', host: /(^|\.)(imasdk\.googleapis\.com|googlesyndication\.com|doubleclick\.net|googleadservices\.com)$/i, global: /\bgoogle\.ima\b|\badsbygoogle\b/ },
  { name: 'Google Analytics / Tag Manager', host: /(^|\.)(google-analytics\.com|googletagmanager\.com|analytics\.google\.com)$/i, global: /\bgtag\s*\(|\bga\s*\(\s*['"]create/ },
];

/**
 * Classifies each char of JS source as code (0), comment (1) or string (2).
 * Heuristic lexer: good enough to tell comments from code for reporting.
 */
export function jsMask(src) {
  const n = src.length;
  const mask = new Uint8Array(n);
  let i = 0;
  let lastSig = ''; // last significant code char
  let lastWord = '';
  const tmplDepth = []; // brace depth at which each open template's ${ started
  let braces = 0;
  const regexOk = () =>
    lastSig === '' || '(,=:[!&|?{};+-*%<>~^'.includes(lastSig) ||
    /^(return|typeof|case|do|else|in|of|new|delete|void|throw|yield|await)$/.test(lastWord);
  const readString = (q) => {
    mask[i++] = 2;
    while (i < n) {
      const c = src[i];
      if (c === '\\') {
        mask[i] = 2;
        if (i + 1 < n) mask[i + 1] = 2;
        i += 2;
        continue;
      }
      if (q === '`' && c === '$' && src[i + 1] === '{') {
        mask[i] = 2;
        mask[i + 1] = 2;
        i += 2;
        tmplDepth.push(braces);
        braces++;
        return false; // back to code inside ${ }
      }
      mask[i++] = 2;
      if (c === q) return true;
      if (q !== '`' && c === '\n') return true; // unterminated
    }
    return true;
  };
  while (i < n) {
    const c = src[i];
    const c2 = src[i + 1];
    if (c === '/' && c2 === '/') {
      while (i < n && src[i] !== '\n') mask[i++] = 1;
      continue;
    }
    if (c === '/' && c2 === '*') {
      const end = src.indexOf('*/', i + 2);
      const stop = end < 0 ? n : end + 2;
      mask.fill(1, i, stop);
      i = stop;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') {
      readString(c);
      lastSig = c;
      lastWord = '';
      continue;
    }
    if (c === '/' && regexOk()) {
      // regex literal
      mask[i++] = 2;
      let cls = false;
      while (i < n) {
        const d = src[i];
        mask[i++] = 2;
        if (d === '\\') {
          if (i < n) mask[i++] = 2;
        } else if (d === '[') cls = true;
        else if (d === ']') cls = false;
        else if (d === '/' && !cls) break;
        else if (d === '\n') break;
      }
      lastSig = ')';
      lastWord = '';
      continue;
    }
    if (c === '{') braces++;
    if (c === '}') {
      braces--;
      if (tmplDepth.length && tmplDepth[tmplDepth.length - 1] === braces) {
        tmplDepth.pop();
        mask[i] = 2;
        i++;
        readString('`'); // continue the template
        lastSig = '`';
        continue;
      }
    }
    if (/[A-Za-z0-9_$]/.test(c)) {
      let j = i;
      while (j < n && /[A-Za-z0-9_$]/.test(src[j])) j++;
      lastWord = src.slice(i, j);
      lastSig = 'a';
      i = j;
      continue;
    }
    if (!/\s/.test(c)) {
      lastSig = c;
      lastWord = '';
    }
    i++;
  }
  return mask;
}

function cssMask(src) {
  const mask = new Uint8Array(src.length);
  const re = /\/\*[\s\S]*?(\*\/|$)/g;
  let m;
  while ((m = re.exec(src))) mask.fill(1, m.index, m.index + m[0].length);
  return mask;
}

function htmlMask(src) {
  const mask = new Uint8Array(src.length);
  const re = /<!--[\s\S]*?(-->|$)/g;
  let m;
  while ((m = re.exec(src))) mask.fill(1, m.index, m.index + m[0].length);
  // inline scripts and styles
  const blocks = /<(script|style)\b([^>]*)>([\s\S]*?)<\/\1\s*>/gi;
  while ((m = blocks.exec(src))) {
    if (mask[m.index] === 1) continue;
    const start = m.index + m[0].indexOf('>') + 1;
    const body = m[3];
    if (m[1].toLowerCase() === 'script' && /\bsrc\s*=/.test(m[2])) continue;
    if (m[1].toLowerCase() === 'script' && /type\s*=\s*["']?(?!module|text\/javascript|application\/javascript)[a-z]/i.test(m[2])) continue;
    const inner = m[1].toLowerCase() === 'script' ? jsMask(body) : cssMask(body);
    mask.set(inner, start);
  }
  return mask;
}

export function maskFor(ext, src) {
  if (ext === 'js' || ext === 'mjs') return jsMask(src);
  if (ext === 'css') return cssMask(src);
  if (ext === 'html' || ext === 'htm') return htmlMask(src);
  if (ext === 'svg' || ext === 'xml') return htmlMask(src);
  return new Uint8Array(src.length); // json, txt, …: all "code"
}

function lineAt(src, idx, cache) {
  // cache: array of newline offsets
  if (!cache.nl) {
    cache.nl = [];
    for (let i = src.indexOf('\n'); i >= 0; i = src.indexOf('\n', i + 1)) cache.nl.push(i);
  }
  let lo = 0;
  let hi = cache.nl.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (cache.nl[mid] < idx) lo = mid + 1;
    else hi = mid;
  }
  return lo + 1;
}

function snippet(src, idx, len) {
  const s = Math.max(0, idx - 30);
  return src.slice(s, idx + len + 30).replace(/\s+/g, ' ').trim().slice(0, 140);
}

const URL_RE = /\b(?:https?|wss?):\/\/(\[[0-9a-f:]+\]|[a-z0-9](?:[a-z0-9-]*[a-z0-9])?(?:\.[a-z0-9](?:[a-z0-9-]*[a-z0-9])?)*)(?::\d+)?[^\s"'`<>()\\{}|^]*/gi;
const PROTO_REL_RE = /(["'`]|url\(\s*["']?|=\s*)\/\/([a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,})(?=[/:"'`)?#\s]|$)/gi;
const COOKIE_WRITE_RE = /\bdocument\s*(?:\.\s*cookie|\[\s*(["'`])cookie\1\s*\])\s*=(?!=)/g;
const EVAL_RE = /\beval\s*\(|\bnew\s+Function\s*\(/g;
const LOCAL_HOSTS = /^(localhost|127\.\d+\.\d+\.\d+|0\.0\.0\.0|\[::1\])$/i;

export function isCdnHost(host) {
  return CDN_HOSTS.some((h) => host === h || host.endsWith('.' + h));
}
export function sdkForHost(host) {
  return SDKS.find((s) => s.host.test(host)) || null;
}

/**
 * Scans one text file. `allowHosts`: hosts an editor has reviewed (downgraded to warnings).
 * @returns {{findings: any[], hosts: Set<string>}}
 */
export function scanText(file, ext, src, { allowHosts = new Set() } = {}) {
  const findings = [];
  const hosts = new Set();
  if (ext === 'map') return { findings, hosts };
  const mask = maskFor(ext, src);
  const lc = {};
  const add = (level, code, idx, len, text) =>
    findings.push({ level, code, file, line: lineAt(src, idx, lc), text, snippet: snippet(src, idx, len) });

  const isNamespace = (idx) => {
    // value of an xmlns / xmlns:foo attribute, or a DOCTYPE identifier
    const before = src.slice(Math.max(0, idx - 40), idx);
    return /xmlns(:[\w-]+)?\s*=\s*["']?$/i.test(before) || /<!DOCTYPE[^>]*$/i.test(src.slice(Math.max(0, idx - 200), idx));
  };

  const report = (host, url, idx) => {
    host = host.toLowerCase();
    const inComment = mask[idx] === 1;
    if (NAMESPACE_HOSTS.has(host) || isNamespace(idx)) return;
    if (LOCAL_HOSTS.test(host)) {
      add('warn', 'local-url', idx, url.length, `refers to ${url} (local address; will not work when hosted)`);
      return;
    }
    hosts.add(host);
    const sdk = sdkForHost(host);
    if (sdk) {
      add(inComment ? 'warn' : 'error', 'sdk', idx, url.length, `${sdk.name} SDK/loader: ${url}`);
      return;
    }
    if (inComment) {
      add('warn', 'external-in-comment', idx, url.length, `external URL in a comment: ${url}`);
      return;
    }
    if (allowHosts.has(host)) {
      add('warn', 'external-allowed', idx, url.length, `external URL (host allowed by --allow-host): ${url}`);
      return;
    }
    if (isCdnHost(host)) {
      add('error', 'cdn', idx, url.length, `library loaded from a CDN: ${url} — download it into the build and load it locally`);
      return;
    }
    add('error', 'external', idx, url.length, `refers to an external host: ${url}`);
  };

  let m;
  URL_RE.lastIndex = 0;
  while ((m = URL_RE.exec(src))) report(m[1], m[0], m.index);
  if (ext !== 'json' && ext !== 'txt') {
    PROTO_REL_RE.lastIndex = 0;
    while ((m = PROTO_REL_RE.exec(src))) {
      const idx = m.index + m[1].length;
      // in JS, only inside strings; elsewhere (HTML attributes, CSS url()) anywhere but comments
      if ((ext === 'js' || ext === 'mjs') && mask[idx] !== 2) continue;
      report(m[2], '//' + m[2], idx);
    }
  }

  if (['js', 'mjs', 'html', 'htm', 'svg'].includes(ext)) {
    COOKIE_WRITE_RE.lastIndex = 0;
    while ((m = COOKIE_WRITE_RE.exec(src))) {
      const comment = mask[m.index] === 1;
      add(comment ? 'warn' : 'error', 'cookie', m.index, m[0].length, comment ? 'document.cookie write (in a comment)' : 'writes document.cookie');
    }
    let evals = 0;
    let first = -1;
    EVAL_RE.lastIndex = 0;
    while ((m = EVAL_RE.exec(src))) {
      if (mask[m.index] !== 0) continue;
      if (first < 0) first = m.index;
      evals++;
    }
    if (evals) add('warn', 'eval', first, 6, `uses eval/new Function (${evals}×)`);
    for (const sdk of SDKS) {
      const g = new RegExp(sdk.global.source, sdk.global.flags.includes('g') ? sdk.global.flags : sdk.global.flags + 'g');
      const hit = g.exec(src);
      if (hit && mask[hit.index] !== 1) {
        add('warn', 'sdk-global', hit.index, hit[0].length, `references the ${sdk.name} SDK (${hit[0]}); calls will fail without it — stub or remove them`);
      }
    }
    const sw = /navigator\s*\.\s*serviceWorker\s*\.\s*register\s*\(/.exec(src);
    if (sw && mask[sw.index] === 0) add('warn', 'service-worker', sw.index, sw[0].length, 'registers a service worker (can serve stale builds across versions; disable PWA export)');
    const coi = /\bcrossOriginIsolated\b|ensureCrossOriginIsolationHeaders\s*["']?\s*:\s*true/.exec(src);
    if (coi && mask[coi.index] === 0) add('warn', 'cross-origin-isolation', coi.index, coi[0].length, 'may need cross-origin isolation (threads / SharedArrayBuffer); the game host does not send COOP/COEP — export single-threaded');
  }
  return { findings, hosts };
}

/** Light scan of binary files (wasm): URLs embedded as strings. Warnings only. */
export function scanBinary(file, buf) {
  const findings = [];
  const s = buf.toString('latin1');
  const re = /(?:https?|wss?):\/\/([a-z0-9.-]+\.[a-z]{2,})[\x21-\x7e]{0,80}/gi;
  const seen = new Set();
  let m;
  while ((m = re.exec(s))) {
    const host = m[1].toLowerCase();
    if (NAMESPACE_HOSTS.has(host) || seen.has(host)) continue;
    seen.add(host);
    findings.push({ level: 'warn', code: 'external-binary', file, line: 0, text: `binary contains a URL string: ${m[0].slice(0, 100)}` });
  }
  return findings;
}

/**
 * Removes <script src> tags that load another portal's SDK from an HTML file.
 * @returns {{html: string, removed: {name: string, src: string}[]}}
 */
export function stripSdkScripts(html) {
  const removed = [];
  const out = html.replace(/<script\b[^>]*\bsrc\s*=\s*(["']?)([^"'\s>]+)\1[^>]*>\s*<\/script\s*>/gi, (tag, _q, src) => {
    let host = '';
    try {
      host = new URL(src.startsWith('//') ? 'https:' + src : src).hostname;
    } catch {
      return tag; // relative
    }
    const sdk = sdkForHost(host) || SDKS.find((s) => s.host.test(src));
    if (!sdk) return tag;
    removed.push({ name: sdk.name, src });
    return `<!-- removed by Shortlist intake: ${sdk.name} SDK -->`;
  });
  return { html: out, removed };
}
