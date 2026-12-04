/**
 * Examen de nivel de la bienvenida: bloques de preguntas del A1 al B2. Se pasa al siguiente
 * bloque solo si se aprueba el anterior, así que quien no sabe nada responde cinco preguntas y
 * no veinte. El nivel es el del primer bloque suspendido; quien los aprueba todos empieza en el
 * B2 (el C1 no se salta nunca). Las líneas de los niveles de antes quedan como saltadas.
 */
import { LEVELS, UNITS } from '../data';
import { PLACEMENT } from '../data/placement';
import type { Cefr, Exercise } from '../types';
import { shuffle, type Rng } from './random';

/** Niveles que mide el examen, en orden. */
export const PLACEMENT_LEVELS = Object.keys(PLACEMENT) as (keyof typeof PLACEMENT)[];
/** Aciertos que hacen falta en un bloque para pasar al siguiente. */
export const PLACEMENT_PASS = 4;
/** Preguntas de cada bloque. */
export const PLACEMENT_BLOCK = 5;

/** Las preguntas de un nivel, en orden aleatorio y con las opciones barajadas. */
export function placementBlock(level: keyof typeof PLACEMENT, rng: Rng = Math.random): Extract<Exercise, { type: 'fill' }>[] {
  return shuffle(PLACEMENT[level], rng).map((line) => {
    const blank = line.tokens.findIndex((t) => t.gap);
    const t = line.tokens[blank];
    return { type: 'fill', line, blank, options: shuffle([t.en, ...t.gap!], rng) };
  });
}

/** Nivel en el que se empieza, según los aciertos de cada bloque hecho (en orden). */
export function placedLevel(scores: number[]): Cefr {
  const failed = scores.findIndex((n) => n < PLACEMENT_PASS);
  return failed >= 0 ? PLACEMENT_LEVELS[failed] : PLACEMENT_LEVELS[PLACEMENT_LEVELS.length - 1];
}

/** ¿Sigue el examen después de estos bloques? Mientras se aprueben y queden niveles. */
export const placementGoesOn = (scores: number[]) => scores.length < PLACEMENT_LEVELS.length && scores.every((n) => n >= PLACEMENT_PASS);

/** Lecciones que se dan por sabidas al empezar en `level`: las de las líneas de los niveles anteriores. */
export function placementSkips(level: Cefr): string[] {
  const below = LEVELS.slice(0, LEVELS.findIndex((lv) => lv.id === level)).map((lv) => lv.id);
  return UNITS.filter((u) => below.includes(u.level)).flatMap((u) => u.lessons.map((l) => l.id));
}
