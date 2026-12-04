/**
 * Curiosidades del Reino Unido y del mundo anglohablante: un texto corto en español y cuatro
 * palabras para practicar. Los significados no se repiten entre curiosidades, porque se usan
 * como opciones incorrectas unas de otras. Las primeras llegan con la zona 2 (fase 3 del
 * ROADMAP); mientras la lista esté vacía, la app no las enseña.
 */

export interface CuriosityWord {
  en: string;
  es: string;
}

export interface Curiosity {
  id: string;
  emoji: string;
  title: string;
  titleEn: string;
  /** Una línea para la lista. */
  summary: string;
  body: string[];
  words: CuriosityWord[];
}

export const CURIOSITIES: Curiosity[] = [];

export const curiosityById = (id: string) => CURIOSITIES.find((c) => c.id === id);

/** Color de las curiosidades (como si fueran una línea más). */
export const CURIOSITY_COLOR = '#e4002b';
