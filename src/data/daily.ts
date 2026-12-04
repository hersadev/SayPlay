/**
 * Lo nuevo de cada día en la portada: fiestas y costumbres de temporada del Reino Unido y una
 * expresión del día (las idiomáticas son de lo que más se nota en un B1 o un B2). Llega con la
 * zona 2 (fase 3 del ROADMAP); mientras las listas estén vacías, la portada no lo enseña.
 */

export interface DailyItem {
  id: string;
  emoji: string;
  en: string;
  es: string;
  /** Una o dos frases de contexto. */
  note: string;
  /** Lo que se dice ese día, si hay una frase típica. */
  say?: { en: string; es: string };
}

export interface SeasonalItem extends DailyItem {
  /** Primer y último día ('MM-DD'), ambos incluidos. Puede cruzar el año: 12-20 → 01-07. */
  from: string;
  to: string;
  /** Se anuncia con una cuenta atrás en las semanas de antes. */
  countdown?: boolean;
}

/**
 * Fiestas (de uno a cuatro días: salen esos días) y temas de temporada (periodos más
 * largos: se alternan con la expresión del día). Ordenados por fecha.
 */
export const SEASON: SeasonalItem[] = [];

/** Expresiones del día: las que se oyen a diario y que ningún libro de A1 enseña. */
export const DAILY_PHRASES: DailyItem[] = [];
