import { CURIOSITIES, type Curiosity, type CuriosityWord } from '../data/curiosities';
import { SCREEN } from '../data/screen';
import { curiosityStatId } from './reviewItems';
import type { Exercise, Phrase } from '../types';
import { sample, shuffle, type Rng } from './random';

export interface CuriosityBuildOptions {
  /** Hay voz inglesa: se añaden ejercicios de escucha. */
  audio: boolean;
  rng?: Rng;
}

/** Un grupo de palabras sueltas para practicar: una curiosidad o una ficha de En pantalla. */
export interface WordSet {
  id: string;
  words: CuriosityWord[];
}

/** Las palabras de un grupo como frases de una sola ficha (con id para el repaso). */
export const wordSetPhrases = (c: WordSet): Phrase[] =>
  c.words.map((w, i) => ({ id: curiosityStatId(c.id, i), tokens: [{ en: w.en }], es: w.es }));

export const curiosityPhrases = (c: Curiosity): Phrase[] => wordSetPhrases(c);

/** Palabras para opciones incorrectas: primero las del mismo grupo, luego las del resto de su lista. */
function others(target: Phrase, own: Phrase[], all: WordSet[], n: number, rng: Rng): Phrase[] {
  const rest = shuffle(all.filter((c) => !own.some((p) => p.id.startsWith(`${c.id}-`))).flatMap(wordSetPhrases), rng);
  const out: Phrase[] = [];
  for (const p of [...shuffle(own, rng), ...rest]) {
    if (out.length >= n) break;
    const en = p.tokens[0].en;
    if (p.id === target.id || p.es === target.es || en === target.tokens[0].en || out.some((o) => o.es === p.es || o.tokens[0].en === en)) continue;
    out.push(p);
  }
  return out;
}

/** Presentación de cada palabra con una comprobación rápida, y su práctica en orden variado. */
export function wordSetExercises(c: WordSet, all: WordSet[], opts: CuriosityBuildOptions): { intro: Exercise[]; practice: Exercise[]; pairs: Exercise } {
  const rng = opts.rng ?? Math.random;
  const own = wordSetPhrases(c);

  const intro: Exercise[] = [];
  for (const p of own) {
    const options = shuffle([p.es, ...others(p, own, all, 3, rng).map((o) => o.es)], rng);
    intro.push({ type: 'intro', phrase: p }, { type: 'pickMeaning', line: p, options, answer: p.es, phraseId: p.id });
  }

  const practice: Exercise[] = [];
  for (const p of sample(own, 2, rng)) {
    const options = shuffle([p, ...others(p, own, all, 2, rng)], rng);
    practice.push({ type: 'pickEnglish', es: p.es, options, answer: options.indexOf(p), phraseId: p.id });
  }
  if (opts.audio)
    for (const p of sample(own, 2, rng)) {
      const options = shuffle([p, ...others(p, own, all, 2, rng)], rng);
      practice.push({ type: 'listen', line: p, options, answer: options.indexOf(p), phraseId: p.id });
    }
  const tf = sample(own, 1, rng)[0];
  const fake = rng() < 0.5 ? others(tf, own, all, 1, rng)[0] : undefined;
  practice.push({ type: 'trueFalse', line: tf, es: fake ? fake.es : tf.es, answer: !fake, phraseId: tf.id });

  const pairs: Exercise = { type: 'match', pairs: shuffle(own, rng).map((p) => ({ en: p, es: p.es, phraseId: p.id })) };
  return { intro, practice, pairs };
}

/**
 * Práctica de una curiosidad: presenta cada palabra con una comprobación rápida, la
 * practica en orden variado (elegir en inglés, escuchar, verdadero o falso) y
 * termina uniendo parejas.
 */
export function buildCuriosityPractice(c: Curiosity, opts: CuriosityBuildOptions): Exercise[] {
  const rng = opts.rng ?? Math.random;
  const { intro, practice, pairs } = wordSetExercises(c, CURIOSITIES, { ...opts, rng });
  return [...intro, ...shuffle(practice, rng), pairs];
}

/**
 * Un ejercicio de repaso para una palabra de una curiosidad o de una ficha de En pantalla, o
 * null si el id no es de ninguna.
 */
export function curiosityReviewExercise(id: string, opts: CuriosityBuildOptions): Exercise | null {
  const rng = opts.rng ?? Math.random;
  for (const all of [CURIOSITIES, SCREEN] as WordSet[][]) {
    const c = all.find((x) => id.startsWith(`${x.id}-`));
    const own = c ? wordSetPhrases(c) : [];
    const p = own.find((x) => x.id === id);
    if (!p) continue;
    const kinds = ['meaning', 'english', ...(opts.audio ? ['listen'] : [])];
    const kind = kinds[Math.floor(rng() * kinds.length)];
    if (kind === 'meaning') {
      const options = shuffle([p.es, ...others(p, own, all, 3, rng).map((o) => o.es)], rng);
      return { type: 'pickMeaning', line: p, options, answer: p.es, phraseId: p.id };
    }
    const options = shuffle([p, ...others(p, own, all, 2, rng)], rng);
    return kind === 'listen'
      ? { type: 'listen', line: p, options, answer: options.indexOf(p), phraseId: p.id }
      : { type: 'pickEnglish', es: p.es, options, answer: options.indexOf(p), phraseId: p.id };
  }
  return null;
}
