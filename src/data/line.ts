import type { Line, Phrase, Pos, Token } from '../types';

/** Signos que van sueltos en la notación y se pegan a la palabra al mostrarlos («Hello, Tom!»). */
const PUNCT = new Set([',', '.', '!', '?', ':', ';', '…']);

/**
 * Convierte la notación compacta del contenido en fichas. Las fichas van separadas por
 * espacios y la puntuación, suelta. `_` hace de espacio dentro de una ficha (un grupo fijo):
 *   'Could I have a coffee , please ?'   'It’s in_front_of the station .'
 * Una ficha entre llaves es un hueco: la primera forma es la correcta y el resto, las
 * opciones incorrectas para el ejercicio de completar (escritas a mano para que no valgan):
 *   'There {are|is|be} two cafés here .'
 * Con `=` se añade el significado de la palabra (para tocarla en las historias):
 *   'the queue=cola'
 */
export function parseTokens(src: string): Token[] {
  return src
    .trim()
    .split(/\s+/)
    .map((raw) => {
      if (PUNCT.has(raw)) return { en: raw, punct: true };
      const [body, gloss] = raw.split('=');
      const es = gloss ? { es: gloss.replace(/_/g, ' ') } : {};
      const gap = /^\{(.+)\}$/.exec(body);
      if (gap) {
        const [en, ...wrong] = gap[1].split('|').map((w) => w.replace(/_/g, ' '));
        if (!en || !wrong.length) throw new Error(`Hueco mal escrito: "${raw}" en "${src}"`);
        return { en, gap: wrong, ...es };
      }
      if (!body || /[{}|]/.test(body)) throw new Error(`Ficha mal escrita: "${raw}" en "${src}"`);
      return { en: body.replace(/_/g, ' '), ...es };
    });
}

export const L = (src: string, es: string): Line => ({ tokens: parseTokens(src), es });

export const P = (id: string, src: string, es: string, note?: string, accept?: string[]): Phrase => ({
  id,
  tokens: parseTokens(src),
  es,
  ...(note ? { note } : {}),
  ...(accept?.length ? { accept } : {}),
});

/**
 * Palabra suelta de una lección de vocabulario: una sola ficha, sin artículo, con su categoría.
 * La sílaba tónica va entre corchetes si tiene más de una (se enseña como «phoTOgraphy»):
 *   W('u5-w-photo', 'pho[to]graphy', 'fotografía', 'n.')
 *   W('u3-w-getup', 'get [up]', 'levantarse', 'phr. v.')
 */
export function W(id: string, word: string, es: string, pos: Pos, note?: string): Phrase {
  const m = /^([^[\]]*)\[([^[\]]+)\]([^[\]]*)$/.exec(word);
  if (!m && /[[\]]/.test(word)) throw new Error(`Sílaba tónica mal marcada: "${word}"`);
  return {
    id,
    tokens: [{ en: m ? m[1] + m[2] + m[3] : word }],
    es,
    pos,
    ...(m ? { stress: m[1] + m[2].toUpperCase() + m[3] } : {}),
    ...(note ? { note } : {}),
  };
}

/** Qué es cada categoría, para leerla en español. */
export const POS_LABEL: Record<Pos, string> = {
  'n.': 'sustantivo',
  'v.': 'verbo',
  'phr. v.': 'phrasal verb',
  'adj.': 'adjetivo',
  'adv.': 'adverbio',
  'prep.': 'preposición',
  'conj.': 'conjunción',
  'pron.': 'pronombre',
  'num.': 'número',
  'excl.': 'interjección',
};

/** ¿Va pegado a la palabra anterior? La puntuación. */
const attaches = (t: Token) => !!t.punct;

/** Separación antes de una ficha: ninguna si es un signo, que va pegado a la palabra anterior; si no, un espacio. */
export function gapBefore(t: Token, first: boolean): string {
  return first || attaches(t) ? '' : ' ';
}

/** El texto en inglés, con la puntuación pegada: «Hello, how are you?». */
export function enText(line: Line): string {
  let out = '';
  line.tokens.forEach((t, i) => (out += gapBefore(t, i === 0) + t.en));
  return out;
}

/** Fichas que forman la frase (sin puntuación). */
export const wordTokens = (line: Line) => line.tokens.filter((t) => !t.punct);
