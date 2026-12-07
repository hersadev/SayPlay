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
    case 'futureContinuous':
      return { aux: all('will'), main: `be ${p.ing}`, plain: all(`will be ${p.ing}`) };
    case 'futurePerfect':
      return { aux: all('will'), main: `have ${p.pp}`, plain: all(`will have ${p.pp}`) };
    case 'wouldHave':
      return { aux: all('would'), main: `have ${p.pp}`, plain: all(`would have ${p.pp}`) };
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
  futureContinuous: 'future continuous',
  futurePerfect: 'future perfect',
  wouldHave: 'condicional con would have',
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
  // Northern · Around town
  V('u5-l4', 'take/took/taken', 'coger (un transporte)', 'present', 'the bus to work every day .', 'Take vale para el transporte (take the bus, take the Tube) y para el tiempo: it takes ten minutes. Irregular: take – took – taken.'),
  // District · Last weekend
  V('u6-l1', 'be/was/been', 'estar, ser', 'past', 'at home all weekend .', 'Was con I, he, she e it; were con you, we y they. Be es el único verbo con dos formas en el past simple.'),
  V('u6-l2', 'watch', 'ver (la tele, una peli)', 'past', 'a film last night .', 'Pasado regular: -ed, igual para todas las personas. Detrás de ch, sh, s, k o p, la -ed suena [t]: watched [wɒtʃt].'),
  V('u6-l3', 'go/went/gone', 'ir', 'past', 'to the beach .', 'Went es el pasado de go, y es igual para todas las personas. Los irregulares hay que aprenderlos de memoria.', 'Last summer ,'),
  V('u6-l4', 'go/went/gone out', 'salir', 'past', 'last night .', 'Negativa en pasado: didn’t + la forma base, para todas las personas. Nunca «didn’t went»: el pasado ya lo lleva did.', undefined, 'negative'),
  V('u6-l4', 'do/did/done', 'hacer', 'past', 'anything at the weekend ?', 'Pregunta en pasado: did delante del sujeto y el verbo en su forma base. Aquí do es el verbo hacer: Did you do…?', undefined, 'question'),
  // Jubilee · Right now
  V('u7-l1', 'cook', 'cocinar', 'continuous', 'dinner right now .', 'Present continuous: am, is o are + verbo en -ing. Es para lo que está pasando ahora mismo: right now, at the moment.'),
  V('u7-l1', 'listen', 'escuchar', 'continuous', 'to the radio ?', 'En la pregunta, am, is o are van delante del sujeto: Are you listening? Listen lleva siempre to delante de lo que se escucha.', undefined, 'question'),
  V('u7-l2', 'work', 'trabajar', 'continuous', 'today .', 'Negativa: am not, aren’t o isn’t + -ing. Hoy no trabajo, pero el resto de la semana sí: lo temporal va en continuous.', undefined, 'negative'),
  V('u7-l3', 'wear/wore/worn', 'llevar puesto', 'continuous', 'a coat today .', 'Wear es llevar ropa puesta; con today, en continuous. La ea de wear suena como la air de hair: [weə].'),
  // Bakerloo · Making plans
  V('u8-l1', 'go/went/gone', 'ir (un plan fijado)', 'continuous', 'to the cinema tonight .', 'El present continuous sirve también para planes ya fijados, con hora o fecha: I’m going to the cinema tonight.'),
  V('u8-l2', 'be/was/been', 'estar', 'will', 'there at eight .', 'Will + verbo en su forma base, igual para todas las personas. Al hablar casi siempre se contrae: I’ll, you’ll, it’ll.'),
  V('u8-l2', 'forget/forgot/forgotten/forgetting', 'olvidar', 'will', 'your birthday .', 'Won’t es la forma corta de will not, para todas las personas. Sirve para prometer: I won’t forget.', undefined, 'negative'),
  // Metropolitan · At the doctor’s
  V('u9-l1', 'feel/felt', 'encontrarse, sentirse', 'present', 'better today ?', 'Do you feel…? pregunta cómo te encuentras. Con he y she, does, y el verbo sin -s: Does she feel better?', undefined, 'question'),
  V('u9-l3', 'have/had', 'tener (que)', 'present', 'to work on Saturdays .', 'Don’t have to es no tener que, no hace falta. Have to se niega con do, como cualquier verbo: she doesn’t have to, nunca «hasn’t to».', undefined, 'negative'),
  // Hammersmith & City · Flat hunting
  V('u10-l1', 'look for', 'buscar', 'continuous', 'a flat near the centre .', 'Look for, buscar: se conjuga look y for va siempre detrás. En continuous, algo que estás haciendo estos días.'),
  V('u10-l3', 'move', 'mudarse', 'past', 'to a quieter street last year .', 'Move, mudarse de casa. Pasado regular: moved. Detrás de un sonido con voz, como la v, la -ed suena [d].'),
  // Waterloo & City · Work and small talk
  V('u11-l1', 'like', 'querer (would like)', 'would', 'a window seat , please .', 'Would like es «querría», más educado que want. Es igual para todas las personas y casi siempre se contrae: I’d like, she’d like.'),
  V('u11-l1', 'like', 'querer (would you like…?)', 'would', 'something to drink ?', 'Would you like…? para ofrecer algo con educación. Would va delante del sujeto y like no cambia.', undefined, 'question'),
  V('u11-l3', 'enjoy', 'disfrutar, gustar', 'present', 'reading in the park .', 'Enjoy va con un nombre o con -ing: I enjoy reading. Con he y she, enjoys: la y detrás de vocal no cambia.'),
  // Elizabeth · Have you ever…?
  V('u12-l1', 'be/was/been', 'estar (haber estado en)', 'perfect', 'to Scotland three times this year .', 'Been to, haber estado en un sitio. Have con I, you, we y they; has con he, she e it. Casi siempre se contrae: I’ve, she’s.'),
  V('u12-l2', 'finish', 'terminar', 'perfect', 'the report yet ?', 'En la pregunta, have o has pasan delante del sujeto: Have you finished…? Yet, al final, es «ya».', undefined, 'question'),
  V('u12-l3', 'meet/met', 'conocer (a alguien)', 'past', 'Tom ten years ago .', 'Con ago, yesterday o last year el momento está terminado: past simple, nunca present perfect. Meet – met – met.'),
  // DLR · How long…?
  V('u13-l1', 'live', 'vivir', 'perfect', 'here since March .', 'Present perfect + since o for para algo que empezó y sigue. En español va en presente: vivo aquí desde marzo.'),
  V('u13-l2', 'wait', 'esperar', 'perfectContinuous', 'long ?', 'En la pregunta, have o has delante del sujeto y been waiting detrás. Has she been waiting long?, ¿lleva mucho esperando?', undefined, 'question'),
  V('u13-l3', 'know/knew/known', 'conocer (a alguien)', 'perfect', 'Tom since we were at school .', 'Know no va en continuous: para lo que dura hasta ahora se usa el present perfect simple. I’ve known him for years.'),
  // Lioness · What happened?
  V('u14-l1', 'sit/sat/sat/sitting', 'estar sentado', 'pastContinuous', 'on a plane .', 'Was o were + -ing para lo que estaba en marcha en un momento del pasado. Sit dobla la t: sitting.', 'This time yesterday ,'),
  V('u14-l2', 'walk', 'andar, ir a pie', 'pastContinuous', 'home when it started to rain .', 'El past continuous es la acción larga; la corta que la interrumpe va en past simple: when it started.'),
  V('u14-l3', 'eat/ate/eaten', 'comer', 'pastPerfect', 'all the popcorn .', 'Had + participio: lo que ya había pasado antes de otro momento del pasado. Igual para todas las personas.', 'By the time the film started ,'),
  // Mildmay · What if…?
  V('u15-l1', 'stay', 'quedarse', 'will', 'at home .', 'Primer condicional: will + verbo en la parte sin if, que va en presente. Al hablar se contrae: I’ll, she’ll, we’ll.', 'If it rains tomorrow ,'),
  V('u15-l3', 'buy/bought', 'comprar', 'would', 'a house by the sea .', 'Segundo condicional: if + pasado y would + verbo, igual para todas las personas. Al hablar, I’d, she’d, they’d.', 'If we won the lottery ,'),
  // Windrush · Get on with it
  V('u16-l1', 'tidy up', 'ordenar, recoger', 'present', 'the kitchen every evening .', 'En un phrasal verb se conjuga el verbo y la partícula no cambia: she tidies up, nunca «she tidy ups».'),
  V('u16-l2', 'grow/grew/grown up', 'criarse', 'past', 'in a small town in the eighties .', 'Grow up, criarse. Irregular: grow – grew – grown. Con una época ya terminada, past simple.'),
  V('u16-l5', 'pick up', 'recoger', 'will', 'the kids from school tomorrow .', 'Will + phrasal verb para ofrecerte o prometer algo: I’ll pick up the kids. Se conjuga pick y up va siempre detrás.'),
  // Weaver · House rules
  V('u17-l3', 'have/had', 'tener (que)', 'past', 'to work late yesterday .', 'Must no tiene pasado: la obligación en pasado es had to, igual para todas las personas.'),
  // Suffragette · It was built by…
  V('u18-l3', 'tell/told', 'decir (a alguien), contar', 'past', 'the truth yesterday .', 'Tell – told – told. Tell the truth, decir la verdad; tell a lie, mentir. En estilo indirecto: she told me…'),
  V('u18-l4', 'ask', 'preguntar; pedir', 'past', 'for help .', 'Ask for, pedir algo: ask for help, pedir ayuda. Pasado regular: asked, que suena [ɑːskt].', 'Last night ,'),
  // Liberty · In my opinion
  V('u19-l1', 'think/thought', 'creer, pensar', 'present', 'it’s a good idea .', 'Para opinar en contra se niega think: I don’t think it’s…, nunca «I think it isn’t». Con he y she, doesn’t think.', undefined, 'negative'),
  V('u19-l4', 'prefer/preferred/preferred/preferring', 'preferir', 'present', 'the countryside to the city .', 'Prefer A to B, preferir A a B. En el pasado y en la -ing se dobla la r: preferred, preferring.'),
  // Oxford · I used to…
  V('u20-l4', 'change', 'cambiar', 'perfect', 'a lot since we were students .', 'Con since y algo que sigue hasta hoy, present perfect: has changed. Nunca «changed since».'),
  // Brighton · If only…
  V('u21-l1', 'go/went/gone', 'ir', 'wouldHave', 'to the beach .', 'Tercer condicional: would have + participio, igual para todas las personas. Al hablar, I’d have gone, casi [aɪdəv].', 'If it had been sunny ,'),
  V('u21-l3', 'miss', 'perder (un tren)', 'wouldHave', 'the train .', 'En negativa, wouldn’t have + participio: lo que no habría pasado. La otra parte va en past perfect: had left.', 'If we had left earlier ,', 'negative'),
  // Manchester · I’d like to complain
  V('u23-l1', 'have/had', 'hacer (que te hagan algo)', 'perfect', 'the boiler checked twice since October .', 'Have something done se conjuga en cualquier tiempo: have had the boiler checked. El primer had es el auxiliar; el segundo, el participio de have.'),
  V('u23-l4', 'have/had', 'hacer (que te hagan algo)', 'continuous', 'the kitchen painted this week .', 'Have something done en continuous: lo que te están haciendo estos días. El participio va detrás de la cosa.'),
  // York · He denied it
  V('u25-l1', 'deny', 'negar', 'past', 'breaking the window .', 'Deny + -ing. La y detrás de consonante cambia a ie: denies, denied.', 'Yesterday ,'),
  V('u25-l3', 'suggest', 'proponer', 'past', 'going to the cinema .', 'Suggest + -ing, nunca «suggested to go». La -ed suena [ɪd] detrás de la t: suggested.', 'Last night ,'),
  // Cardiff · This time next year
  V('u26-l1', 'lie/lay/lain', 'estar tumbado', 'futureContinuous', 'on a beach .', 'Future continuous: will be + -ing, igual para todas las personas. Lie hace lying: la ie pasa a y.', 'This time tomorrow ,'),
  V('u26-l2', 'finish', 'terminar', 'futurePerfect', 'the project .', 'Future perfect: will have + participio, lo que ya estará hecho antes de una fecha. Va casi siempre con by.', 'By the end of the year ,'),
  V('u26-l4', 'work', 'trabajar', 'futureContinuous', 'on the project .', 'Won’t be + -ing: lo que no estará en marcha en un momento del futuro. Igual para todas las personas.', 'This time next week ,', 'negative'),
];

/** Verbos por id. */
export const VERB_BY_ID: Record<string, Verb> = Object.fromEntries(VERBS.map((v) => [v.id, v]));
