import type { Tense, Verb, VerbMode, VerbParts } from '../types';

/*
 * Formas verbales de la ruta. Cada verbo se presenta en una lección (su tabla, con una nota) y
 * desde ahí sale en el ejercicio de conjugar: «She ___ to work by bus. (go)».
 *
 * Un verbo se escribe por sus partes, separadas por /: la base, el pasado y el participio
 * ('go/went/gone'). Si es regular basta la base ('work'), y si la -ing o la -s de la 3.ª persona
 * no siguen la regla, van detrás: 'stop/stopped/stopped/stopping', 'travel/travelled/travelled/travelling'.
 * Las seis formas (I, you, he/she, we, you, they) salen solas del tiempo y del modo.
 *
 * `rest` es lo que sigue al verbo, en la notación de las frases, y tiene que valer para las seis
 * personas; `lead`, lo que va delante del sujeto (un marcador de tiempo con su coma). En una
 * pregunta, rest termina en ?: «___ you live near here?».
 *
 * Las opciones incorrectas salen de otras personas y de los tiempos que se confunden (went por
 * has gone, is working por works), así que la frase tiene que dejar claro el tiempo con un
 * marcador: every day, yesterday, right now, since 2020.
 */

/** Pasado regular: work → worked, live → lived, study → studied. */
const pastOf = (b: string) => (b.endsWith('e') ? `${b}d` : /[^aeiou]y$/.test(b) ? `${b.slice(0, -1)}ied` : `${b}ed`);
/** -s de la 3.ª persona: works, watches, studies, goes. */
const thirdOf = (b: string) => (/(s|sh|ch|x|z|o)$/.test(b) ? `${b}es` : /[^aeiou]y$/.test(b) ? `${b.slice(0, -1)}ies` : `${b}s`);
/** -ing: working, making (sin la e), lying (ie → y). Las consonantes que se doblan van a mano. */
const ingOf = (b: string) => (b.endsWith('ie') ? `${b.slice(0, -2)}ying` : /[^aeio]e$/.test(b) && b !== 'be' ? `${b.slice(0, -1)}ing` : `${b}ing`);

/** Verbos de varias palabras (get up, look for): se conjuga la primera y el resto la sigue. */
function partsOf(spec: string): VerbParts {
  const [head, ...tail] = spec.split(' ');
  const [base, past = pastOf(base), pp = past, ing = ingOf(base), third = BASE_THIRD[base] ?? thirdOf(base)] = head.split('/');
  const more = tail.length ? ` ${tail.join(' ')}` : '';
  return {
    base: base + more,
    third: third + more,
    past: past + more,
    pp: pp + more,
    ing: ing + more,
    // stopped y travelled son regulares aunque doblen la consonante; fed o learnt, no.
    irregular: !(past === pastOf(base) || (past.startsWith(base) && past.endsWith('ed'))) || pp !== past,
  };
}

/** Las -s que no siguen la regla. */
const BASE_THIRD: Record<string, string> = { have: 'has', be: 'is' };

const BE_PRESENT = ['am', 'are', 'is', 'are', 'are', 'are'];
const BE_PAST = ['was', 'were', 'was', 'were', 'were', 'were'];
const HAVE = ['have', 'have', 'has', 'have', 'have', 'have'];
const DO = ['do', 'do', 'does', 'do', 'do', 'do'];
const NEG: Record<string, string> = { am: 'am not', are: 'aren’t', is: 'isn’t', was: 'wasn’t', were: 'weren’t', have: 'haven’t', has: 'hasn’t', had: 'hadn’t', do: 'don’t', does: 'doesn’t', did: 'didn’t', will: 'won’t', would: 'wouldn’t' };

/** Auxiliar de cada persona y lo que le sigue, en un tiempo (null: sin auxiliar, como en «she works»). */
function build(p: VerbParts, tense: Tense): { aux: string[] | null; main: string; plain: string[] } {
  const all = (x: string) => Array(6).fill(x) as string[];
  const be = p.base === 'be';
  switch (tense) {
    case 'present':
      if (be) return { aux: BE_PRESENT, main: '', plain: BE_PRESENT };
      return { aux: DO, main: p.base, plain: [p.base, p.base, p.third, p.base, p.base, p.base] };
    case 'past':
      if (be) return { aux: BE_PAST, main: '', plain: BE_PAST };
      return { aux: all('did'), main: p.base, plain: all(p.past) };
    case 'continuous':
      return { aux: BE_PRESENT, main: p.ing, plain: BE_PRESENT.map((a) => `${a} ${p.ing}`) };
    case 'pastContinuous':
      return { aux: BE_PAST, main: p.ing, plain: BE_PAST.map((a) => `${a} ${p.ing}`) };
    case 'perfect':
      return { aux: HAVE, main: p.pp, plain: HAVE.map((a) => `${a} ${p.pp}`) };
    case 'perfectContinuous':
      return { aux: HAVE, main: `been ${p.ing}`, plain: HAVE.map((a) => `${a} been ${p.ing}`) };
    case 'pastPerfect':
      return { aux: all('had'), main: p.pp, plain: all(`had ${p.pp}`) };
    case 'will':
      return { aux: all('will'), main: p.base, plain: all(`will ${p.base}`) };
    case 'would':
      return { aux: all('would'), main: p.base, plain: all(`would ${p.base}`) };
  }
}

/** Lo que va en el hueco en cada persona y, en una pregunta, lo que sigue al sujeto. */
export function formsOf(p: VerbParts, tense: Tense, mode: VerbMode): { forms: string[]; main?: string } {
  const { aux, main, plain } = build(p, tense);
  if (mode === 'affirmative') return { forms: plain };
  if (mode === 'question') return { forms: aux!, main };
  return { forms: aux!.map((a) => `${NEG[a]}${main ? ` ${main}` : ''}`) };
}

function verbId(inf: string, tense: Tense, mode: VerbMode) {
  const base = inf.replace(/ /g, '-');
  return [base, tense === 'present' ? '' : tense, mode === 'affirmative' ? '' : mode].filter(Boolean).join('-');
}

/**
 * Un verbo en un tiempo:
 *   V('u3-l2', 'go/went/gone', 'ir', 'past', 'to the beach .', 'Irregular: …', 'Last summer ,')
 *   V('u2-l1', 'work', 'trabajar', 'present', 'here ?', '…', undefined, 'question')
 */
export function V(lesson: string, spec: string, es: string, tense: Tense, rest: string, note: string, lead?: string, mode: VerbMode = 'affirmative'): Verb {
  const parts = partsOf(spec);
  const { forms, main } = formsOf(parts, tense, mode);
  return {
    id: verbId(parts.base, tense, mode),
    lesson,
    inf: parts.base,
    es,
    tense,
    mode,
    parts,
    forms,
    ...(main !== undefined ? { main } : {}),
    rest,
    note,
    ...(lead ? { lead } : {}),
  };
}

export const TENSE_LABEL: Record<Tense, string> = {
  present: 'present simple',
  past: 'past simple',
  continuous: 'present continuous',
  pastContinuous: 'past continuous',
  perfect: 'present perfect',
  perfectContinuous: 'present perfect continuous',
  pastPerfect: 'past perfect',
  will: 'futuro con will',
  would: 'condicional con would',
};

export const MODE_LABEL: Record<VerbMode, string> = {
  affirmative: '',
  negative: 'negativa',
  question: 'pregunta',
};

/** Los verbos de la ruta, en el orden en que se presentan. */
export const VERBS: Verb[] = [
  // Victoria · Hello!
  V('u1-l2', 'be/was/been', 'estar, ser', 'present', 'fine today .', 'Am con I; is con he, she e it; are con todos los demás. Al hablar casi siempre se contrae: I’m, you’re, she’s, they’re.'),
  V('u1-l4', 'be/was/been', 'ser', 'present', 'from London ?', 'En la pregunta, am, is o are pasan delante del sujeto: you are → are you? Con be no hace falta do.', undefined, 'question'),
  V('u1-l4', 'be/was/been', 'ser', 'present', 'English .', 'La negativa añade not: I’m not, you aren’t, she isn’t. Con I no hay forma corta de am not: se dice I’m not.', undefined, 'negative'),
  // Central · My family
  V('u2-l2', 'have/had', 'tener (con got)', 'present', 'got a big family .', 'Have got es «tener» en el inglés británico. Con he, she e it, has: she has got. Al hablar se contrae: I’ve got, she’s got.'),
  // Circle · My day
  V('u3-l1', 'get/got/got/getting up', 'levantarse', 'present', 'early every day .', 'Con he, she e it la -s va en el verbo, no en la partícula: she gets up, nunca «she get ups».'),
  V('u3-l1', 'work', 'trabajar', 'present', 'in an office .', 'El present simple es para la rutina y lo que es siempre así. Solo cambia la 3.ª persona: he works, she works.'),
  V('u3-l3', 'go/went/gone', 'ir', 'present', 'to work by bus every day .', 'Go y do añaden -es con he, she e it: goes, does. Igual las que acaban en -sh, -ch o -s: watches, finishes.'),
  V('u3-l3', 'live', 'vivir', 'present', 'near here ?', 'Las preguntas llevan do delante del sujeto; con he, she e it, does, y el verbo se queda sin -s: Does she live…?', undefined, 'question'),
  V('u3-l4', 'like', 'gustar', 'present', 'coffee .', 'Negativa con don’t, o doesn’t con he, she e it, y el verbo en su forma base: she doesn’t like, nunca «doesn’t likes».', undefined, 'negative'),
  // Piccadilly · At the café
  V('u4-l2', 'need', 'necesitar', 'present', 'some milk .', 'Need se conjuga como cualquier verbo: she needs, does he need…? Con lo incontable en afirmativa, some: some milk.'),
  V('u4-l4', 'want', 'querer', 'present', 'a receipt ?', 'Do you want…? es directo. Para ofrecer algo con más cortesía, en una tienda o en casa, se dice «Would you like…?».', undefined, 'question'),
];

/** Verbos por id. */
export const VERB_BY_ID: Record<string, Verb> = Object.fromEntries(VERBS.map((v) => [v.id, v]));
