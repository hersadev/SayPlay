import { DAILY_FACTS, DAILY_PHRASES, SEASON, type DailyItem, type SeasonalItem } from '../data/daily';
import type { Line } from '../types';
import { dayKey, diffDays } from './dates';

/** Lo que dura como mucho una fiesta: más largo es un tema de temporada. */
export const EVENT_MAX_DAYS = 4;
/** Con cuántos días de antelación se anuncia una fiesta con cuenta atrás. */
export const COUNTDOWN_DAYS = 45;

export type DailyKind = 'event' | 'season' | 'phrase' | 'fact';

export type DailyPick = { item: DailyItem; kind: DailyKind };

/** Una lista en parejas, cada una con su posición relativa en la lista (para mezclar dos listas de distinto largo). */
const pairsOf = (list: DailyItem[], kind: DailyKind) =>
  Array.from({ length: Math.ceil(list.length / 2) }, (_, i) => ({
    at: (2 * i + 1) / list.length,
    picks: list.slice(2 * i, 2 * i + 2).map((item): DailyPick => ({ item, kind })),
  }));

/**
 * Expresiones y datos curiosos, de dos en dos y repartidos a lo largo de la rotación: E E D D E E…
 * Así se mezclan tanto los días seguidos (en un mes sin temas) como los alternos (cuando los
 * temas se llevan los impares). El día n saca el n-ésimo: nada se repite hasta dar la vuelta.
 */
export const ROTATION: DailyPick[] = [...pairsOf(DAILY_PHRASES, 'phrase'), ...pairsOf(DAILY_FACTS, 'fact')]
  .sort((a, b) => a.at - b.at)
  .flatMap((p) => p.picks);

/** Días que dura un periodo (en un año no bisiesto). */
export function spanDays(item: Pick<SeasonalItem, 'from' | 'to'>): number {
  return diffDays(`2001-${item.from}`, `${item.to < item.from ? 2002 : 2001}-${item.to}`) + 1;
}

export const isEvent = (item: SeasonalItem) => spanDays(item) <= EVENT_MAX_DAYS;

/** Días que lleva activo el periodo hoy (0 = empieza hoy), o -1 si hoy no toca. */
function elapsed(item: SeasonalItem, today: string): number {
  const year = Number(today.slice(0, 4));
  for (const y of [year, year - 1]) {
    const start = `${y}-${item.from}`;
    const end = `${item.to < item.from ? y + 1 : y}-${item.to}`;
    const d = diffDays(start, today);
    if (d >= 0 && diffDays(today, end) >= 0) return d;
  }
  return -1;
}

/**
 * Lo del día, siempre el mismo para la misma fecha:
 * - Si hay fiesta, la fiesta (la más corta, si coinciden).
 * - Si no, los días impares del mes un tema de temporada (los recién empezados antes) y
 *   los pares una expresión o un dato curioso; en un mes sin temas, todos los días.
 */
export function dailyPick(today = dayKey()): DailyPick | null {
  const active = SEASON.map((item) => ({ item, d: elapsed(item, today) })).filter((x) => x.d >= 0);
  const events = active.filter((x) => isEvent(x.item)).sort((a, b) => spanDays(a.item) - spanDays(b.item));
  if (events.length) return { item: events[0].item, kind: 'event' };
  const themes = active.sort((a, b) => a.d - b.d).map((x) => x.item);
  const dom = Number(today.slice(8));
  if (themes.length && dom % 2 === 1) return { item: themes[((dom - 1) / 2) % themes.length], kind: 'season' };
  // Uno por fecha: así no se repite hasta dar la vuelta a la rotación, haya temas o no.
  if (!ROTATION.length) return themes.length ? { item: themes[0], kind: 'season' } : null;
  return ROTATION[diffDays('2000-01-01', today) % ROTATION.length];
}

/** La próxima fiesta con cuenta atrás (desde mañana) y los días que faltan, si está cerca. */
export function nextCountdown(today = dayKey()): { item: SeasonalItem; days: number } | null {
  const year = Number(today.slice(0, 4));
  let best: { item: SeasonalItem; days: number } | null = null;
  for (const item of SEASON) {
    if (!item.countdown) continue;
    const days = Math.min(...[year, year + 1].map((y) => diffDays(today, `${y}-${item.from}`)).filter((d) => d > 0));
    if (days <= COUNTDOWN_DAYS && (!best || days < best.days)) best = { item, days };
  }
  return best;
}

/** Lo que se le da a la voz. */
export const spokenLine = ({ en, es }: { en: string; es: string }): Line => ({ tokens: [{ en }], es });
