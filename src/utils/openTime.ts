/**
 * Temps d'ouverture anonyme : un total par jour, toutes personnes confondues, en tranches de 10 s.
 * Compté en mémoire seulement : rien n'est lu ni écrit sur l'appareil, aucun identifiant n'est envoyé.
 * Même règles que TafsirIA (src/utils/metrics.js) : page visible, arrêt après 5 min sans geste.
 */
const UNIT_MS = 10_000;
const IDLE_MS = 300_000;
const MAX_COUNT = 50;
const SEND_UNITS = 30;
const CHECK_MS = 30_000;
const ACTIVITY_EVENTS = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'scroll'] as const;

export function createOpenTimeCounter(now: () => number = Date.now, visible = true) {
  let since: number | null = visible ? now() : null;
  let lastActivity = now();
  let ms = 0;

  const settle = () => {
    if (since === null) return;
    const t = now();
    ms += Math.max(0, Math.min(t, lastActivity + IDLE_MS) - since);
    since = t;
  };

  return {
    activity() {
      if (since === null || now() - lastActivity < 1000) return;
      settle();
      lastActivity = now();
    },
    show() {
      if (since !== null) return;
      since = now();
      lastActivity = since;
    },
    hide() {
      settle();
      since = null;
    },
    /** Tranches à envoyer. À la fermeture, arrondi au plus proche ; l'écart, même négatif, est reporté. */
    take(closing: boolean) {
      settle();
      const units = closing ? Math.round(ms / UNIT_MS) : Math.floor(ms / UNIT_MS);
      const count = Math.min(MAX_COUNT, Math.max(0, units));
      ms -= count * UNIT_MS;
      return count;
    },
    pending() {
      settle();
      return Math.floor(ms / UNIT_MS);
    },
  };
}

function send(count: number) {
  if (count <= 0) return;
  const body = JSON.stringify({ events: [{ action: 'open_time', count }] });
  try {
    const blob = new Blob([body], { type: 'application/json' });
    if (navigator.sendBeacon?.('/api/metrics', blob)) return;
    void fetch('/api/metrics', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // Hors ligne ou navigateur restreint : ce temps n'est pas compté.
  }
}

/** Démarre la mesure. `isBusy` : une séance rythmée tourne, elle compte même sans geste. Renvoie l'arrêt. */
export function startOpenTime(isBusy: () => boolean): () => void {
  const counter = createOpenTimeCounter(Date.now, document.visibilityState !== 'hidden');
  const onActivity = () => counter.activity();
  const close = () => {
    counter.hide();
    send(counter.take(true));
  };
  const onVisibility = () => (document.visibilityState === 'hidden' ? close() : counter.show());
  const options = { capture: true, passive: true };

  ACTIVITY_EVENTS.forEach(type => document.addEventListener(type, onActivity, options));
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pagehide', close);
  const id = setInterval(() => {
    if (isBusy()) counter.activity();
    if (counter.pending() >= SEND_UNITS) send(counter.take(false));
  }, CHECK_MS);

  return () => {
    clearInterval(id);
    ACTIVITY_EVENTS.forEach(type => document.removeEventListener(type, onActivity, options));
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('pagehide', close);
  };
}
