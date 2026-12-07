import { SCREEN, type ScreenQuote } from '../data/screen';
import { wordTokens } from '../data/line';
import type { Exercise, Token } from '../types';
import { wordSetExercises, type CuriosityBuildOptions } from './curiosityBuilder';
import { properNouns, tilesText } from './lessonBuilder';
import { sample, shuffle } from './random';

/**
 * Fichas para ordenar una cita: sin la mayúscula de inicio de frase, salvo los nombres propios
 * (los del curso y los que la cita escribe con mayúscula más adelante: «Bond. James Bond.»).
 */
export function quoteTiles(q: ScreenQuote): Token[] {
  const words = wordTokens(q.quote);
  const names = new Set(words.slice(1).filter((t) => /^\p{Lu}/u.test(t.en)).map((t) => t.en));
  return words.map((t, i) => {
    const keep = i > 0 || names.has(t.en) || properNouns().has(t.en) || /^\p{Lu}{2}/u.test(t.en);
    return { en: keep ? t.en : t.en.charAt(0).toLowerCase() + t.en.slice(1) };
  });
}

/**
 * Ordenar las fichas de la cita. Las de distracción salen primero de las opciones de su hueco
 * (las que confunden de verdad: your por you’re) y luego de las otras citas.
 */
function buildQuote(q: ScreenQuote, rng: () => number, dictation: boolean): Exercise {
  const words = quoteTiles(q);
  const used = new Set(words.map((t) => t.en.toLowerCase()));
  const extra: Token[] = [];
  const want = words.length > 3 ? 3 : 2;
  const gaps = q.quote.tokens.flatMap((t) => t.gap ?? []).filter((w) => !w.includes(' '));
  const fromOthers = shuffle(SCREEN.filter((o) => o.id !== q.id), rng).flatMap((o) => sample(quoteTiles(o), 1, rng));
  for (const t of [...shuffle(gaps.map((en) => ({ en })), rng), ...fromOthers]) {
    if (extra.length >= want) break;
    if (used.has(t.en.toLowerCase())) continue;
    used.add(t.en.toLowerCase());
    extra.push({ en: t.en });
  }
  let tiles = shuffle([...words, ...extra], rng);
  // Barajadas pueden quedar en orden (con dos palabras, a menudo): se vuelve a barajar.
  for (let i = 0; i < 5 && tilesText(tiles.filter((t) => words.includes(t))) === tilesText(words); i++) tiles = shuffle(tiles, rng);
  if (tilesText(tiles.filter((t) => words.includes(t))) === tilesText(words)) tiles = [...extra, ...[...words].reverse()];
  return dictation
    ? { type: 'dictation', line: q.quote, tiles, phraseId: q.quote.id }
    : { type: 'build', es: q.quote.es, line: q.quote, tiles, phraseId: q.quote.id };
}

/** Completar el hueco de la cita, si lo tiene. */
function fillQuote(q: ScreenQuote, rng: () => number): Exercise | null {
  const i = q.quote.tokens.findIndex((t) => t.gap?.length);
  if (i < 0) return null;
  const t = q.quote.tokens[i];
  return { type: 'fill', line: q.quote, blank: i, options: shuffle([t.en, ...sample(t.gap!, 2, rng)], rng), phraseId: q.quote.id };
}

/**
 * Práctica de una ficha de En pantalla: presenta la cita, luego sus cuatro palabras, y mezcla su
 * práctica con la de la cita (ordenarla, completar el hueco y, con voz, el dictado). Termina
 * uniendo parejas.
 */
export function buildScreenPractice(q: ScreenQuote, opts: CuriosityBuildOptions): Exercise[] {
  const rng = opts.rng ?? Math.random;
  const { intro, practice, pairs } = wordSetExercises(q, SCREEN, { ...opts, rng });
  const quote: Exercise[] = [buildQuote(q, rng, false)];
  const fill = fillQuote(q, rng);
  if (fill) quote.push(fill);
  const last = opts.audio ? buildQuote(q, rng, true) : null;
  return [{ type: 'intro', phrase: q.quote }, ...intro, ...shuffle([...practice, ...quote], rng), ...(last ? [last] : []), pairs];
}
