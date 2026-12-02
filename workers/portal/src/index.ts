import { handleBeacon, type Env } from './beacon';

// Only handlers may be exported from a Worker entry module, so the beacon
// logic (and its testable helpers) lives in beacon.ts.
const empty = (status: number) => new Response(null, { status });

export default {
  async fetch(request, env): Promise<Response> {
    const url = new URL(request.url);
    if (url.pathname === '/api/b') return handleBeacon(request, env);
    if (url.pathname.startsWith('/api/')) return empty(404);
    return env.ASSETS.fetch(request);
  },
} satisfies ExportedHandler<Env>;
