/** XP total necesaria para alcanzar el nivel `n` (nivel 1 = 0 XP). */
export const xpForLevel = (n: number) => 15 * n * (n - 1);

export function levelOf(xp: number): number {
  let n = 1;
  while (xp >= xpForLevel(n + 1)) n++;
  return n;
}

/** Progreso dentro del nivel actual: [xp ganada en el nivel, xp que pide el nivel]. */
export function levelProgress(xp: number): [number, number] {
  const n = levelOf(xp);
  return [xp - xpForLevel(n), xpForLevel(n + 1) - xpForLevel(n)];
}

/** Rangos por nivel, como un viaje: de turista a Londres de toda la vida y más allá. */
const RANKS: { en: string; es: string }[] = [
  { en: 'Tourist', es: 'turista' },
  { en: 'Visitor', es: 'visitante' },
  { en: 'Traveller', es: 'viajero' },
  { en: 'Passenger', es: 'pasajero' },
  { en: 'Regular', es: 'cliente habitual' },
  { en: 'Commuter', es: 'el que va y viene cada día' },
  { en: 'Resident', es: 'residente' },
  { en: 'Neighbour', es: 'vecino del barrio' },
  { en: 'Londoner', es: 'londinense de adopción' },
  { en: 'Local', es: 'uno más del barrio' },
  { en: 'Bilingual', es: 'bilingüe' },
  { en: 'Polyglot', es: 'políglota' },
  { en: 'Wordsmith', es: 'maestro de la palabra' },
];

/** Rango de un nivel: el nombre en inglés y lo que significa. Pasado el último, sigue siendo el último. */
export function rankOf(level: number): { en: string; es: string } {
  return RANKS[Math.min(Math.max(level, 1), RANKS.length) - 1];
}

export const XP = {
  learn: 10,
  conversation: 15,
  practice: 8,
  story: 12,
  curiosity: 8,
  /** Ficha de En pantalla practicada. */
  screen: 8,
  /** Redacción terminada y revisada con su lista. */
  writing: 15,
  /** Examen de línea aprobado (una vez por línea). */
  exam: 20,
  perfectBonus: 5,
};

/** Veces que una lección o historia da todos sus puntos; desde la siguiente, da la mitad. */
export const FULL_XP_TIMES = 2;

/**
 * Puntos de una sesión. Si es de menos valor (lección o historia repetida más de
 * FULL_XP_TIMES veces, o repaso sin frases pendientes), la mitad y sin el extra por no fallar:
 * así no se sube de rango ni se cumple el objetivo repitiendo lo mismo sin aprender nada.
 */
export function sessionXp(kind: keyof Omit<typeof XP, 'perfectBonus'>, perfect: boolean, reduced: boolean): number {
  if (reduced) return Math.ceil(XP[kind] / 2);
  return XP[kind] + (perfect ? XP.perfectBonus : 0);
}
