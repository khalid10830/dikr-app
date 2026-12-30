// Seule route : POST /api/metrics, le temps d'ouverture anonyme de dikr.
// Une ligne par jour UTC et par action, sans IP, cookie, identifiant ni navigateur.
// Même table et même unité (tranches de 10 s) que TafsirIA : le backoffice lit les deux de la même façon.

const CREATE = `CREATE TABLE IF NOT EXISTS daily_counters (
  day TEXT NOT NULL,
  action TEXT NOT NULL,
  detail TEXT NOT NULL DEFAULT '',
  count INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, action, detail)
)`;
const ADD = `INSERT INTO daily_counters (day, action, detail, count) VALUES (?, 'open_time', 'web', ?)
  ON CONFLICT(day, action, detail) DO UPDATE SET count = count + excluded.count`;
const MAX_COUNT = 50;
const MAX_BODY = 500;

const answer = (status) => new Response(null, { status, headers: { 'Cache-Control': 'no-store' } });

/** `{ events: [{ action: 'open_time', count }] }`, et rien d'autre. `null` si le corps n'est pas exactement cela. */
export function readCount(body) {
  if (!body || Object.keys(body).join() !== 'events' || !Array.isArray(body.events) || body.events.length !== 1) return null;
  const e = body.events[0];
  if (!e || Object.keys(e).sort().join() !== 'action,count' || e.action !== 'open_time') return null;
  return Number.isInteger(e.count) && e.count >= 1 && e.count <= MAX_COUNT ? e.count : null;
}

async function metrics(request, env) {
  if (request.method !== 'POST') return answer(405);
  if (request.headers.get('Origin') !== new URL(request.url).origin) return answer(403);
  const text = await request.text();
  let count = null;
  try {
    count = text.length <= MAX_BODY ? readCount(JSON.parse(text)) : null;
  } catch { /* corps illisible */ }
  if (count === null) return answer(400);
  try {
    const day = new Date().toISOString().slice(0, 10);
    await env.METRICS_DB.batch([env.METRICS_DB.prepare(CREATE), env.METRICS_DB.prepare(ADD).bind(day, count)]);
  } catch {
    console.error('open_time: write failed');
  }
  return answer(204);
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (pathname === '/api/metrics') return metrics(request, env);
    if (pathname.startsWith('/api/')) return answer(404);
    return env.ASSETS.fetch(request);
  },
};
