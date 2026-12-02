# Game frame protocol (version 1)

How the portal page and a game running in its sandboxed, cross-origin iframe talk
to each other (plan §5.2). The game side is normally our **shim**
(`shim/src/shim.js`), which the game host serves at `/__sl/shim.js` and the
intake command inserts as the first script of every game's entry page.
Developers may implement this protocol natively instead.

## Origins

- The portal page lives at the portal origin (`site.origin`, or `http://localhost:4321` in dev).
- Each game lives at its own origin: `https://{slug}-play.{gameDomain}` (prod),
  `http://{slug}-play.localhost:8787` (dev).
- The iframe is created with `referrerpolicy="origin"`, so `document.referrer`
  inside the game is the portal origin.
- **Portal → game:** `iframe.contentWindow.postMessage(msg, gameOrigin)`. The portal
  only accepts messages where `event.source === iframe.contentWindow` and
  `event.origin === gameOrigin`.
- **Game → portal:** `parent.postMessage(msg, portalOrigin)`. The shim only accepts
  messages where `event.source === window.parent` and `event.origin` is in its
  allow-list of portal origins (injected by the game host from its
  `PORTAL_ORIGINS` setting at serve time, replacing the token `__SL_PORTAL_ORIGINS__`
  in the shim with a JSON array).

## Envelope

Every message is a plain object: `{ sl: 1, type: string, ...fields }`.
Unknown types are ignored. Messages without `sl === 1` are ignored.

## Game → portal

| type | fields | when |
|---|---|---|
| `loading` | — | shim has started (first script of the page) |
| `ready` | `ms` (number, ms since shim start) | first frame painted after `load` (double rAF after the window `load` event), or when the game calls `window.SL.ready()` itself, whichever comes first |
| `exit` | — | player held **Esc** for one second inside the game; the portal leaves play mode and focuses its Exit control |
| `vitals` | `name` (`'INP'`\|`'CLS'`\|`'LCP'`), `value`, `rating` | from `web-vitals` inside the frame, reported on `visibilitychange` to hidden / when final |
| `error` | `message` (≤ 200 chars) | uncaught error or unhandled rejection (first 3 only) |

## Portal → game

| type | fields | effect in the shim |
|---|---|---|
| `mute` | `muted` (boolean) | sets every AudioContext's master gain to 0/1 (the shim wraps `AudioContext` so all output passes through one master `GainNode`), sets `muted` on every `<audio>`/`<video>` |
| `pause` | — | suspends AudioContexts, pauses media elements, holds `requestAnimationFrame` callbacks until resume, dispatches `window` event `sl:pause` |
| `resume` | — | undoes `pause`, dispatches `sl:resume` |

The shim also pauses on its own when the game window loses focus *and* the page
becomes hidden, and resumes when visible again.

## Shim guarantees inside the frame

- `document.cookie` is disabled (getter returns `''`, setter is a no-op).
- `window.SL` is exposed: `{ version: 1, ready(): void, onPause(fn), onResume(fn), muted: boolean }`
  so our own games can integrate natively (call `SL.ready()` once interactive,
  stop timers in `onPause`).
- Holding Esc for 1 s posts `exit`. A short Esc press is passed through to the game.
