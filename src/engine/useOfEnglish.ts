/**
 * Use of English: los ejercicios del First que no salen de una frase del curso, sino de una ficha
 * escrita a mano (data/useOfEnglish.ts). Transformar con una palabra dada, formar una palabra y
 * completar sin opciones se escriben (o, sin teclado, se elige entre tres); el error se encuentra
 * tocando la palabra que está mal.
 */
import { enText, parseTokens } from '../data/line';
import { UOE_BY_ID } from '../data/useOfEnglish';
import type { Exercise, Line, Token, UoeItem, UoeKind } from '../types';
import { matchesLine } from './answer';
import { sample, shuffle, type Rng } from './random';

/** Id para el repaso espaciado de una ficha (como el de una frase). */
export const uoeStatId = (item: UoeItem) => `uoe-${item.id}`;
export const uoeOfStat = (id: string): UoeItem | undefined => (id.startsWith('uoe-') ? UOE_BY_ID[id.slice(4)] : undefined);

/** Cómo se llama cada parte en español, y lo que pide. */
export const UOE_LABEL: Record<UoeKind, { title: string; part: string; hint: string }> = {
  transform: { title: 'Dilo de otra manera', part: 'Key word transformation', hint: 'Usa la palabra dada sin cambiarla. En el examen, de dos a cinco palabras (las contracciones cuentan dos).' },
  wordForm: { title: 'Forma la palabra', part: 'Word formation', hint: 'Cambia la palabra de la derecha para que encaje: un nombre, un adjetivo, un contrario…' },
  cloze: { title: 'Completa con una palabra', part: 'Open cloze', hint: 'Una sola palabra, casi siempre gramatical: una preposición, un auxiliar, un relativo…' },
  error: { title: '¿Dónde está el error?', part: 'Error típico', hint: 'Toca la palabra que está mal o que sobra.' },
};

const GAP = '___';

/** Lo que va antes y después del hueco, y la frase entera con una respuesta en él. */
export function uoeSentence(item: UoeItem, answer = item.answer[0]): { before: string; after: string; line: Line } {
  const [b, a = ''] = item.text.split(GAP);
  const before = b.trim() ? parseTokens(b) : [];
  const after = a.trim() ? parseTokens(a) : [];
  const mid = answer.split(' ').map((en) => ({ en }));
  const line: Line = { tokens: [...before, ...mid, ...after], es: item.es };
  if (!before.length && line.tokens[0]) line.tokens[0] = { en: line.tokens[0].en.charAt(0).toUpperCase() + line.tokens[0].en.slice(1) };
  return { before: enText({ tokens: before, es: '' }), after: enText({ tokens: after, es: '' }), line };
}

/** Las fichas de un error, sin los corchetes, la posición de la mala y la frase corregida. */
export function spotSentence(item: UoeItem): { tokens: Token[]; wrong: number; line: Line } {
  const tokens = parseTokens(item.text.replace(/\[([^\]]+)\]/, '$1'));
  const raw = item.text.trim().split(/\s+/);
  const wrong = raw.findIndex((w) => /^\[.+\]$/.test(w));
  const fix = item.answer[0];
  const fixed: Token[] = tokens.flatMap((t, i) => (i !== wrong ? [t] : fix ? fix.split(' ').map((en) => ({ en })) : []));
  if (fixed[0] && !fixed[0].punct) fixed[0] = { en: fixed[0].en.charAt(0).toUpperCase() + fixed[0].en.slice(1) };
  return { tokens, wrong, line: { tokens: fixed, es: item.es } };
}

/** Un ejercicio de una ficha. Con `write` se escribe; si no, se elige entre tres. */
export function uoeExercise(item: UoeItem, write: boolean, rng: Rng): Exercise {
  const phraseId = uoeStatId(item);
  if (item.kind === 'error') return { type: 'spot', item, ...spotSentence(item), phraseId };
  const { before, after, line } = uoeSentence(item);
  const ex: Exercise = { type: 'uoe', item, before, after, line, phraseId };
  if (write) return ex;
  return { ...ex, options: shuffle([item.answer[0], ...sample(item.wrong, 2, rng)], rng) };
}

/** ¿Vale lo que se ha escrito? Cualquiera de las respuestas, sin mirar mayúsculas y con las contracciones. */
export const uoeAccepts = (item: UoeItem, value: string) => item.answer.some((a) => matchesLine({ tokens: [{ en: a }], es: '' }, value));

/** Fichas que se practican en una lección de frases. */
export const UOE_PER_LESSON = 2;
/** En la línea del simulacro, el doble: las suyas y otras ya vistas del mismo tipo. */
export const UOE_PER_MOCK = 4;
