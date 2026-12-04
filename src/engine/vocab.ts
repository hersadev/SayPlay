/** Vocabulario aprendido: frases y palabras sueltas, con búsqueda. */
import { PHRASES } from '../data';
import { enText, wordTokens } from '../data/line';
import { FUNCTION_GLOSS, GLOSSARY } from '../data/glossary';
import { FULL_STORIES } from '../data/stories/all';
import type { Line, Pos, Token } from '../types';
import { isContentWord, properNouns } from './lessonBuilder';

export interface VocabWord {
  en: string;
  /** Significado: frase de una sola palabra, glosario de las historias o el de las lecciones. */
  es?: string;
  /** Frases aprendidas en las que aparece. */
  phrases: string[];
  /** Si es una palabra de vocabulario: su categoría y su sílaba tónica. */
  pos?: Pos;
  stress?: string;
}

/** Clave de una palabra: en minúscula y con el apóstrofo recto (I’m e I'm son la misma). */
export const wordKey = (en: string) => en.toLowerCase().replace(/[’‘]/g, "'");

/** Significados sacados de las fichas de las historias (`palabra=significado`). */
let glossary: Map<string, string> | null = null;
function gloss(): Map<string, string> {
  if (glossary) return glossary;
  const map = new Map<string, string>();
  const walk = (x: unknown) => {
    if (!x || typeof x !== 'object') return;
    if (Array.isArray(x)) return x.forEach(walk);
    const o = x as Record<string, unknown>;
    if (Array.isArray(o.tokens)) for (const t of o.tokens as Token[]) if (t.es && !map.has(wordKey(t.en))) map.set(wordKey(t.en), t.es);
    Object.values(o).forEach(walk);
  };
  walk(FULL_STORIES);
  return (glossary = map);
}

/** Frases de una sola palabra («Hello!», «Thanks.»): su traducción es el significado de la palabra. */
let single: Map<string, string> | null = null;
function singles(): Map<string, string> {
  if (single && single.size) return single;
  single = new Map();
  for (const p of Object.values(PHRASES)) {
    const toks = wordTokens(p);
    if (toks.length === 1 && !single.has(wordKey(toks[0].en))) single.set(wordKey(toks[0].en), p.es);
  }
  return single;
}

/**
 * Significado de una palabra, si se conoce: glosario de las lecciones, frases de una sola
 * palabra, palabras gramaticales y, por último, el glosario de las historias.
 */
export const meaningOf = (en: string): string | undefined => {
  const k = wordKey(en);
  return GLOSSARY[k] ?? singles().get(k) ?? FUNCTION_GLOSS[k] ?? gloss().get(k);
};

/** Palabras con contenido de las frases aprendidas, en el orden en que aparecen. */
export function learnedWords(phraseIds: string[]): VocabWord[] {
  const words = new Map<string, VocabWord>();
  for (const id of phraseIds) {
    const p = PHRASES[id];
    const toks = wordTokens(p);
    for (const t of toks) {
      if (!isContentWord(t)) continue;
      const key = wordKey(t.en);
      // Los nombres propios conservan la mayúscula; el resto se muestra en minúscula.
      const w = words.get(key) ?? { en: properNouns().has(t.en) ? t.en : key, phrases: [] };
      if (!w.phrases.includes(id)) w.phrases.push(id);
      // Una frase de una sola palabra es su mejor traducción.
      if (toks.length === 1) {
        w.es = p.es;
        if (p.pos) Object.assign(w, { pos: p.pos }, p.stress ? { stress: p.stress } : {});
      }
      words.set(key, w);
    }
  }
  for (const w of words.values()) w.es ??= meaningOf(w.en);
  return [...words.values()];
}

/** Una palabra suelta como línea, para poder oírla. */
export const wordLine = (w: VocabWord): Line => ({ tokens: [{ en: w.en }], es: w.es ?? '' });

/** Minúsculas y sin tildes, para buscar en español o en inglés. */
const fold = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[’‘]/g, "'")
    .toLowerCase();

/** ¿Coincide la búsqueda con el texto? Se busca en inglés y en español, sin tildes ni mayúsculas. */
export function matchesQuery(query: string, line: { en: string; es?: string }): boolean {
  const q = fold(query.trim());
  if (!q) return true;
  return fold(line.en).includes(q) || (!!line.es && fold(line.es).includes(q));
}

/** Texto en que se busca una frase. */
export const phraseSearchText = (id: string) => {
  const p = PHRASES[id];
  return { en: enText(p), es: p.es };
};

export const wordSearchText = (w: VocabWord) => ({ en: w.en, es: w.es });
