// A small UCI wrapper around Stockfish running in a Web Worker.
export const LEVELS = {
  beginner: { label: 'Beginner', blurb: 'Makes mistakes. Good for learning the moves.', engine: false },
  easy: { label: 'Easy', blurb: 'Stockfish held back to about 1320 Elo.', elo: 1320, ms: 250 },
  medium: { label: 'Medium', blurb: 'Stockfish at about 1700 Elo: a solid club player.', elo: 1700, ms: 450 },
  hard: { label: 'Hard', blurb: 'Stockfish at about 2300 Elo: master strength.', elo: 2300, ms: 800 },
  impossible: { label: 'Impossible', blurb: 'Stockfish at full strength. No takebacks, no hints.', elo: 0, ms: 1600 },
};

export class Engine {
  constructor(url) {
    this.url = url;
    this.listeners = new Set();
    this.busy = null;
    this.loaded = null;
  }
  load() {
    if (this.loaded) return this.loaded;
    this.loaded = new Promise((resolve, reject) => {
      let w;
      try { w = new Worker(this.url); } catch (e) { reject(e); return; }
      this.w = w;
      w.onmessage = (e) => { const line = String(e.data); for (const f of [...this.listeners]) f(line); };
      w.onerror = (e) => reject(new Error(e.message || 'Engine failed to load'));
      const timer = setTimeout(() => reject(new Error('Engine took too long to load')), 30000);
      this.waitFor('uciok').then(() => { this.send('isready'); return this.waitFor('readyok'); }).then(() => { clearTimeout(timer); resolve(this); }, reject);
      this.send('uci');
    });
    this.loaded.catch(() => { this.loaded = null; });
    return this.loaded;
  }
  send(cmd) { this.w.postMessage(cmd); }
  waitFor(prefix, onLine) {
    return new Promise((resolve) => {
      const f = (line) => { if (onLine) onLine(line); if (line.startsWith(prefix)) { this.listeners.delete(f); resolve(line); } };
      this.listeners.add(f);
    });
  }
  async stop() { if (this.busy) { this.send('stop'); try { await this.busy; } catch { /* ignore */ } } }
  /** Best move for a position at a given level, as {from, to, promotion}. */
  async bestMove(fen, levelKey, overrideMs) {
    await this.load();
    await this.stop();
    const L = LEVELS[levelKey];
    if (L.elo) { this.send('setoption name UCI_LimitStrength value true'); this.send(`setoption name UCI_Elo value ${L.elo}`); }
    else { this.send('setoption name UCI_LimitStrength value false'); this.send('setoption name Skill Level value 20'); }
    this.send('isready'); await this.waitFor('readyok');
    this.send(`position fen ${fen}`);
    this.send(`go movetime ${overrideMs ?? L.ms}`);
    this.busy = this.waitFor('bestmove');
    const line = await this.busy; this.busy = null;
    const m = line.split(' ')[1];
    if (!m || m === '(none)') return null;
    return { from: m.slice(0, 2), to: m.slice(2, 4), promotion: m[4] };
  }
  newGame() { if (this.w) { this.send('ucinewgame'); } }
}
