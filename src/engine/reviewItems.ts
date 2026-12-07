/**
 * Qué entra en el repaso espaciado. No solo las frases de la ruta: también el vocabulario
 * de las curiosidades y de las fichas de En pantalla practicadas, los verbos de las tablas
 * vistas y los ejercicios del First. Todo lo que se puede fallar vuelve cuando toca.
 */
import { learnedPhrases } from '../data';
import { CURIOSITIES } from '../data/curiosities';
import { SCREEN } from '../data/screen';
import { VERBS } from '../data/verbs';
import { conjStatId } from './conjugation';
import { UOE } from '../data/useOfEnglish';
import { uoeStatId } from './useOfEnglish';

/** Id de la palabra n (desde 0) de una curiosidad o de una ficha de En pantalla. */
export const curiosityStatId = (curiosityId: string, n: number) => `${curiosityId}-${n + 1}`;

/**
 * Ids de todo lo aprendido que puede repasarse, sin repetir: frases primero, luego curiosidades,
 * En pantalla, verbos y ejercicios del First.
 */
export function reviewIds(completed: Record<string, unknown>): string[] {
  const ids = new Set(learnedPhrases(completed));
  for (const c of [...CURIOSITIES, ...SCREEN]) if (completed[c.id]) c.words.forEach((_, n) => ids.add(curiosityStatId(c.id, n)));
  for (const v of VERBS) if (completed[v.lesson]) ids.add(conjStatId(v));
  for (const u of UOE) if (completed[u.lesson]) ids.add(uoeStatId(u));
  return [...ids];
}
