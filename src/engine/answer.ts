/**
 * Corrección de respuestas libres (escritas con el teclado o dichas en voz alta).
 *
 * Se ignoran las mayúsculas, la puntuación, los espacios de más y las tildes (café = cafe), y
 * el apóstrofo tipográfico (’) vale como el recto ('). Las contracciones valen igual que la
 * forma entera: I'm = I am, don't = do not, can't = cannot. La ortografía americana (color,
 * center, traveled) se da por buena, pero se avisa de cómo se escribe en británico (spellingSlip).
 */
import { enText } from '../data/line';
import type { Line, Phrase } from '../types';

/** Forma común para comparar: minúsculas, sin tildes, apóstrofo recto, sin puntuación ni espacios de más. */
export function normalizeEn(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/[  ]/g, ' ')
    .replace(/[.,!?;:…«»"“”()¡¿]/g, ' ')
    .replace(/\s*'\s*/g, "'")
    .replace(/\s*-\s*/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

// ---------- Contracciones ----------

/** Negaciones que no salen de quitar n't: can't → can not, won't → will not. */
const NOT: Record<string, string> = { "can't": 'can not', cannot: 'can not', "won't": 'will not', "shan't": 'shall not' };
/** Delante de 's, lo que hace que sea is o has y no un posesivo (Tom's car). */
const S_IS = new Set(['it', 'he', 'she', 'that', 'there', 'here', 'what', 'who', 'where', 'when', 'how', 'why', 'this', 'everyone', 'everything', 'nobody', 'nothing', 'somebody', 'someone', 'something']);

/** Lo que puede querer decir una palabra contraída (I'm → I am; he's → he is o he has). */
function wordForms(w: string): string[] {
  if (NOT[w]) return [NOT[w]];
  if (w === "let's") return ['let us'];
  if (/^\w+n't$/.test(w)) return [w.slice(0, -3) + ' not'];
  const m = /^(\w+)'(m|re|ve|ll|d|s)$/.exec(w);
  if (!m) return [w];
  const [, head, tail] = m;
  switch (tail) {
    case 'm': return [`${head} am`];
    case 're': return [`${head} are`];
    case 've': return [`${head} have`];
    case 'll': return [`${head} will`];
    case 'd': return [`${head} would`, `${head} had`];
    default: return S_IS.has(head) ? [`${head} is`, `${head} has`] : [w];
  }
}

/** Todas las maneras de leer un texto ya normalizado con sus contracciones deshechas (como mucho 16). */
export function expansions(s: string): string[] {
  let out = [''];
  for (const w of s.split(' ')) {
    const forms = wordForms(w);
    out = out.flatMap((pre) => forms.map((f) => (pre ? `${pre} ${f}` : f))).slice(0, 16);
  }
  return out;
}

// ---------- Ortografía americana ----------

/** Raíces en -or que en británico van en -our (color → colour, favorite → favourite). */
const OUR = ['arbor', 'ardor', 'armor', 'behavior', 'candor', 'clamor', 'color', 'demeanor', 'endeavor', 'favor', 'fervor', 'flavor', 'glamor', 'harbor', 'honor', 'humor', 'labor', 'neighbor', 'odor', 'parlor', 'rancor', 'rigor', 'rumor', 'savior', 'savor', 'splendor', 'tumor', 'valor', 'vapor', 'vigor'];
const OUR_ENDINGS = ['', 's', 'ed', 'ing', 'ite', 'ites', 'ful', 'able', 'ably', 'er', 'ers', 'less', 'hood', 'hoods', 'ly', 'al'];
/**
 * Palabras que cambian enteras (center → centre, traveled → travelled, gray → grey). Fuera las que
 * también existen en británico con otro sentido: tire (cansar), check (comprobar), meter (contador).
 */
const WORDS: Record<string, string> = {
  center: 'centre', centers: 'centres', centered: 'centred', theater: 'theatre', theaters: 'theatres',
  liter: 'litre', liters: 'litres', kilometer: 'kilometre', kilometers: 'kilometres', centimeter: 'centimetre', centimeters: 'centimetres',
  fiber: 'fibre', somber: 'sombre', caliber: 'calibre',
  traveled: 'travelled', traveling: 'travelling', traveler: 'traveller', travelers: 'travellers',
  canceled: 'cancelled', canceling: 'cancelling', labeled: 'labelled', labeling: 'labelling', modeled: 'modelled', modeling: 'modelling',
  fueled: 'fuelled', fueling: 'fuelling', jeweler: 'jeweller', jewelry: 'jewellery', marvelous: 'marvellous', quarreled: 'quarrelled',
  enroll: 'enrol', enrollment: 'enrolment', fulfill: 'fulfil', fulfillment: 'fulfilment', skillful: 'skilful', willful: 'wilful',
  gray: 'grey', mom: 'mum', moms: 'mums', pajamas: 'pyjamas', program: 'programme', programs: 'programmes',
  catalog: 'catalogue', catalogs: 'catalogues', dialog: 'dialogue', dialogs: 'dialogues', analog: 'analogue',
  analyze: 'analyse', analyzed: 'analysed', analyzing: 'analysing', paralyze: 'paralyse', paralyzed: 'paralysed',
  defense: 'defence', offense: 'offence', pretense: 'pretence', cozy: 'cosy', donut: 'doughnut', donuts: 'doughnuts',
  plow: 'plough', skeptical: 'sceptical', mustache: 'moustache', aluminum: 'aluminium', aging: 'ageing', judgment: 'judgement',
  omelet: 'omelette', omelets: 'omelettes',
};
/** Formas americanas → británicas, con las de -our ya generadas. */
const US_UK: Record<string, string> = { ...WORDS };
for (const root of OUR) for (const end of OUR_ENDINGS) US_UK[root + end] = root.slice(0, -2) + 'our' + end;

/** El texto con la ortografía británica, y las palabras que ha cambiado. */
function toBritish(s: string): { text: string; changed: string[] } {
  const changed: string[] = [];
  const text = s
    .split(' ')
    .map((w) => {
      const uk = US_UK[w];
      if (!uk) return w;
      changed.push(uk);
      return uk;
    })
    .join(' ');
  return { text, changed };
}

// ---------- Comparar ----------

/** Formas válidas de una frase, ya normalizadas: la frase y las alternativas que acepta. */
export function lineForms(line: Line | Phrase): string[] {
  const accept = 'accept' in line ? (line.accept ?? []) : [];
  return [...new Set([enText(line), ...accept].map(normalizeEn))];
}

/** ¿Dicen lo mismo dos textos normalizados, contracciones aparte? */
function same(a: string, b: string): boolean {
  if (a === b) return true;
  const ea = new Set(expansions(a));
  return expansions(b).some((x) => ea.has(x));
}

/** ¿El texto dice exactamente la frase (o una de sus alternativas), con ortografía británica? */
export const exactMatch = (line: Line, input: string) => {
  const s = normalizeEn(input);
  return lineForms(line).some((f) => same(f, s));
};

/**
 * ¿Solo falla la ortografía americana? (color por colour): vale, pero se avisa. Devuelve las
 * palabras como se escriben en británico, o una lista vacía si no es eso.
 */
export function spellingSlip(line: Line, input: string): string[] {
  const s = normalizeEn(input);
  if (!s || exactMatch(line, input)) return [];
  const { text, changed } = toBritish(s);
  if (!changed.length) return [];
  return lineForms(line).some((f) => same(f, text)) ? [...new Set(changed)] : [];
}

/** ¿El texto dice la frase? Con ortografía británica o americana. */
export const matchesLine = (line: Line, input: string) => !!normalizeEn(input) && (exactMatch(line, input) || spellingSlip(line, input).length > 0);

function distance(a: string, b: string): number {
  const A = [...a];
  const B = [...b];
  let prev = Array.from({ length: B.length + 1 }, (_, j) => j);
  for (let i = 1; i <= A.length; i++) {
    const cur = [i];
    for (let j = 1; j <= B.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (A[i - 1] === B[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[B.length];
}

/** Para la voz: con las contracciones deshechas y sin apóstrofos ni espacios (el reconocimiento escribe «I'm» o «I am»). */
const spoken = (s: string) => toBritish(expansions(normalizeEn(s))[0]).text.replace(/[\s'-]/g, '');

/** Parecido (0–1) entre lo reconocido y la frase. */
export function similarity(line: Line, input: string): number {
  const s = spoken(input);
  if (!s) return 0;
  return Math.max(...lineForms(line).map((f) => {
    const t = spoken(f);
    return 1 - distance(s, t) / Math.max(s.length, t.length);
  }));
}

/** Parecido mínimo para dar por buena una frase dicha en voz alta (el reconocimiento no es perfecto). */
export const SPEECH_THRESHOLD = 0.85;

/** ¿Alguna de las transcripciones del reconocimiento de voz dice la frase? */
export const spokenMatches = (line: Line, transcripts: string[]) =>
  transcripts.some((t) => matchesLine(line, t) || similarity(line, t) >= SPEECH_THRESHOLD);
