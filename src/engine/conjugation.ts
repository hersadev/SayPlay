/**
 * Ejercicio de conjugar: una frase con el verbo en hueco («She ___ to work by bus.») y el
 * infinitivo a la vista. Sale de las tablas de data/verbs.ts. En los tiempos compuestos el hueco
 * es la forma entera (has gone), para practicar a la vez el auxiliar y el participio; en una
 * pregunta, el auxiliar («___ she work here?» → Does).
 */
import { enText, parseTokens } from '../data/line';
import { formsOf, MODE_LABEL, TENSE_LABEL, VERB_BY_ID } from '../data/verbs';
import type { Exercise, Line, Tense, Token, Verb } from '../types';
import { normalizeEn } from './answer';
import { sample, shuffle, type Rng } from './random';

/** Sujetos de cada persona: I, you, he/she, we, you (plural), they. */
export const SUBJECTS = [['I'], ['you'], ['he', 'she'], ['we'], ['you'], ['they']];
/** Cómo se lee cada persona en la tabla (you sale dos veces: tú y vosotros). */
const WHO = ['I', 'you', 'he, she', 'we', 'you', 'they'];

/** Id para el repaso espaciado de un verbo (como el de una frase). */
export const conjStatId = (v: Verb) => `conj-${v.id}`;
export const verbOfStat = (id: string): Verb | undefined => (id.startsWith('conj-') ? VERB_BY_ID[id.slice(5)] : undefined);

/** Sujetos con los que se practica una persona. */
export const subjectsOf = (_v: Verb, slot: number) => SUBJECTS[slot];

/** Nombre del tiempo y del modo: «present simple», «past simple · pregunta». */
export const tenseLabel = (v: Verb) => [TENSE_LABEL[v.tense], MODE_LABEL[v.mode]].filter(Boolean).join(' · ');

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const words = (s: string): Token[] => (s ? s.split(' ').map((en) => ({ en })) : []);

/** La frase de un verbo con un sujeto: lo que va antes del hueco, el hueco y lo que sigue. */
export function conjSentence(v: Verb, slot: number, subject: string) {
  const answer = v.forms[slot];
  const lead = v.lead ? parseTokens(v.lead) : [];
  const rest = parseTokens(v.rest);
  const question = v.mode === 'question';
  // En la pregunta el auxiliar va delante del sujeto: «Does she work here?».
  const head: Token[] = question ? [...lead] : [...lead, { en: subject }];
  const tail: Token[] = question ? [{ en: subject }, ...words(v.main ?? ''), ...rest] : rest;
  const gap = !head.length ? cap(answer) : answer;
  if (head.length && !lead.length) head[0] = { en: cap(head[0].en) };
  const line: Line = { tokens: [...head, ...words(gap), ...tail], es: `${v.inf} (${v.es}), ${tenseLabel(v)}` };
  return { answer: gap, before: enText({ tokens: head, es: '' }), after: enText({ tokens: tail, es: '' }), line };
}

/** Las seis filas de la tabla: quién, la forma y lo que se oye al tocarla. */
export function tableRows(v: Verb): { who: string; form: string; speak: string }[] {
  return WHO.map((who, slot) => {
    const subject = SUBJECTS[slot][0];
    if (v.mode === 'question') {
      const form = `${v.forms[slot]} ${subject}${v.main ? ` ${v.main}` : ''}…?`;
      return { who, form: cap(form), speak: cap(form.replace('…', '')) };
    }
    return { who, form: v.forms[slot], speak: `${cap(subject)} ${v.forms[slot]}` };
  });
}

/** Los tiempos de los que salen las formas equivocadas de cada uno (confusiones típicas). */
const CONFUSED: Record<Tense, Tense[]> = {
  present: ['continuous', 'past'],
  past: ['present', 'perfect'],
  continuous: ['present'],
  pastContinuous: ['past', 'continuous'],
  perfect: ['past', 'pastPerfect'],
  perfectContinuous: ['perfect', 'continuous'],
  pastPerfect: ['perfect', 'past'],
  will: ['present', 'would'],
  would: ['will', 'past'],
  futureContinuous: ['will', 'continuous', 'would'],
  futurePerfect: ['will', 'perfect', 'would'],
  wouldHave: ['would', 'pastPerfect', 'will'],
};

/**
 * Formas equivocadas para una persona: las de otras personas en el mismo tiempo (goes por go),
 * la misma persona en tiempos que se confunden (went, is going) y, si es irregular, el error de
 * regularizar o de cruzar pasado y participio (has went, goed).
 */
export function wrongForms(v: Verb, slot: number): string[] {
  const answer = v.forms[slot];
  const p = v.parts;
  const pool = [
    ...v.forms,
    ...CONFUSED[v.tense].map((t) => formsOf(p, t, v.mode).forms[slot]),
  ];
  if (v.mode === 'affirmative') {
    if (['perfect', 'pastPerfect', 'futurePerfect', 'wouldHave'].includes(v.tense)) pool.push(answer.replace(p.pp, p.past), answer.replace(p.pp, p.base));
    if (v.tense === 'past') pool.push(p.pp, p.ing);
    if (v.tense === 'present') pool.push(p.ing);
    if (p.irregular && v.tense === 'past') pool.push(`${p.base}ed`);
  }
  // Tras don’t, doesn’t y didn’t va la base: doesn’t goes y didn’t went son el error típico.
  if (v.mode === 'negative' && p.base !== 'be' && v.tense === 'present') pool.push(answer.replace(new RegExp(`${p.base}$`), p.third));
  if (v.mode === 'negative' && p.base !== 'be' && v.tense === 'past') pool.push(answer.replace(new RegExp(`${p.base}$`), p.past));
  const seen = new Set([normalizeEn(answer)]);
  return pool.filter((f) => f && !seen.has(normalizeEn(f)) && seen.add(normalizeEn(f)));
}

/**
 * Un ejercicio de conjugar. Con `write` se escribe la forma; si no, se elige entre tres.
 * `slot` fija la persona (si no, al azar); el sujeto de he/she se elige al azar.
 */
export function conjugate(v: Verb, write: boolean, rng: Rng, slot?: number): Exercise {
  const s = slot ?? Math.floor(rng() * SUBJECTS.length);
  const subjects = subjectsOf(v, s);
  const subject = subjects[Math.floor(rng() * subjects.length)];
  const { answer, before, after, line } = conjSentence(v, s, subject);
  const ex: Exercise = { type: 'conjugate', verb: v, slot: s, before, after, answer, line, phraseId: conjStatId(v) };
  if (write) return ex;
  const wrong = sample(wrongForms(v, s), 2, rng).map((f) => (answer === v.forms[s] ? f : cap(f)));
  return { ...ex, options: shuffle([answer, ...wrong], rng) };
}

/** Personas distintas para practicar varias veces el mismo verbo. */
export const slots = (n: number, rng: Rng) => shuffle([0, 1, 2, 3, 4, 5], rng).slice(0, n);
