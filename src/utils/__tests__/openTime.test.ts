import { describe, expect, it, vi } from 'vitest';
import { createOpenTimeCounter } from '../openTime';
import worker, { readCount } from '../../../worker/index.js';

const MIN = 60_000;

describe('temps d’ouverture', () => {
  it('compte la page visible, s’arrête après 5 min sans geste', () => {
    let t = 0;
    const c = createOpenTimeCounter(() => t);
    t += 60 * MIN;
    c.activity();
    t += MIN;
    c.hide();
    t += 60 * MIN;
    expect(c.take(true)).toBe(36);
    expect(c.take(true)).toBe(0);
  });

  it('les visites courtes ne gonflent pas le total', () => {
    let t = 0;
    let units = 0;
    const c = createOpenTimeCounter(() => t, false);
    for (let i = 0; i < 100; i += 1) {
      c.show();
      t += 7000;
      c.hide();
      units += c.take(true);
      t += MIN;
    }
    expect(units).toBe(70);
  });

  it('une séance signalée toutes les 30 s compte en entier', () => {
    let t = 0;
    const c = createOpenTimeCounter(() => t);
    for (let i = 0; i < 40; i += 1) {
      t += 30_000;
      c.activity();
    }
    expect(c.pending()).toBe(120);
  });
});

describe('serveur', () => {
  const setup = () => {
    const rows: unknown[][] = [];
    const stmt = (args: unknown[]) => ({ args, bind: (...a: unknown[]) => stmt(a) });
    const env = {
      METRICS_DB: {
        prepare: () => stmt([]),
        batch: async (l: { args: unknown[] }[]) => { l.forEach(s => s.args.length && rows.push(s.args)); },
      },
      ASSETS: { fetch: async () => new Response('site') },
    };
    const post = (body: unknown, origin = 'https://dikr.app') =>
      worker.fetch(
        new Request('https://dikr.app/api/metrics', {
          method: 'POST',
          headers: { Origin: origin, 'CF-Connecting-IP': '203.0.113.9', 'User-Agent': 'sentinelle' },
          body: JSON.stringify(body),
        }),
        env
      );
    return { rows, env, post };
  };

  it('n’écrit que le jour et le nombre de tranches', async () => {
    vi.useFakeTimers({ now: new Date('2026-12-31T23:59:00Z') });
    const { rows, post } = setup();
    expect((await post({ events: [{ action: 'open_time', count: 12 }] })).status).toBe(204);
    expect(rows).toEqual([['2026-12-31', 12]]);
    vi.useRealTimers();
  });

  it('refuse une autre origine et tout champ en plus', async () => {
    const { rows, post } = setup();
    expect((await post({ events: [{ action: 'open_time', count: 1 }] }, 'https://autre.test')).status).toBe(403);
    for (const e of [{ action: 'open_time', count: 51 }, { action: 'open_time', count: 1.5 }, { action: 'autre', count: 1 }, { action: 'open_time', count: 1, id: 'x' }]) {
      expect((await post({ events: [e] })).status).toBe(400);
    }
    expect(readCount(null)).toBe(null);
    expect(rows).toEqual([]);
  });

  it('laisse le reste du site aux fichiers', async () => {
    const { env } = setup();
    expect(await (await worker.fetch(new Request('https://dikr.app/'), env)).text()).toBe('site');
    expect((await worker.fetch(new Request('https://dikr.app/api/autre'), env)).status).toBe(404);
  });
});
