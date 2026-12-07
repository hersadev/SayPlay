import { TUBE_LINE } from './tube';
import type { Cefr, Lesson, Line, LineRef, LineText, Phrase, Unit } from '../types';
import { u1 } from './units/u1';
import { u2 } from './units/u2';
import { u3 } from './units/u3';
import { u4 } from './units/u4';
import { u5 } from './units/u5';
import { u6 } from './units/u6';
import { u7 } from './units/u7';
import { u8 } from './units/u8';
import { u9 } from './units/u9';
import { u10 } from './units/u10';
import { u11 } from './units/u11';
import { u12 } from './units/u12';
import { u13 } from './units/u13';
import { u14 } from './units/u14';
import { u15 } from './units/u15';
import { u16 } from './units/u16';
import { u17 } from './units/u17';
import { u18 } from './units/u18';
import { u19 } from './units/u19';
import { u20 } from './units/u20';
import { u21 } from './units/u21';
import { u22 } from './units/u22';
import { u23 } from './units/u23';
import { u24 } from './units/u24';
import { u25 } from './units/u25';
import { u26 } from './units/u26';
import { u27 } from './units/u27';

/** Las líneas de la ruta, en orden. Cada una pertenece a un nivel del MCER, de A1 a C1. */
export const UNITS: Unit[] = [u1, u2, u3, u4, u5, u6, u7, u8, u9, u10, u11, u12, u13, u14, u15, u16, u17, u18, u19, u20, u21, u22, u23, u24, u25, u26, u27];

/** Los niveles en orden, con lo que significa cada uno: cada uno es una zona del plano, de la 1 a la 5. */
export const LEVELS: { id: Cefr; zone: number; name: string; detail: string }[] = [
  { id: 'A1', zone: 1, name: 'Acceso', detail: 'Presentarte, pedir lo básico y entender frases muy cotidianas.' },
  { id: 'A2', zone: 2, name: 'Plataforma', detail: 'Contar lo que has hecho, hablar de tu entorno y resolver gestiones sencillas.' },
  { id: 'B1', zone: 3, name: 'Umbral', detail: 'Desenvolverte en casi cualquier situación de viaje, contar experiencias y dar tu opinión con razones.' },
  { id: 'B2', zone: 4, name: 'Avanzado', detail: 'Argumentar con matices, entender textos complejos y hablar con nativos con fluidez. Ojo: el B2 pide unas 4.000 palabras, y la ruta sola no llega; lee y escucha inglés de verdad.' },
  { id: 'C1', zone: 5, name: 'Dominio operativo eficaz', detail: 'Expresarte con soltura y precisión, captar lo implícito y la ironía, y usar el inglés en el trabajo o la universidad.' },
];

/** Nombre de la línea en el plano: Victoria, Hammersmith & City, DLR. */
export const lineName = (unitIdx: number) => UNITS[unitIdx]?.line ?? '';
/** Su abreviatura de tres letras, para la insignia y el código de estación (VIC·01). */
export const lineCode = (unitIdx: number) => TUBE_LINE[lineName(unitIdx)]?.code ?? lineName(unitIdx).slice(0, 3).toUpperCase();

/**
 * Frases de todas las líneas por id. Se rellena al cargar el texto (loadLines): la ruta solo
 * necesita el esqueleto de cada línea, y el texto se descarga aparte, antes de la primera lección.
 */
export const PHRASES: Record<string, Phrase> = {};
export const PHRASE_UNIT: Record<string, string> = {};

const TEXT: Record<string, () => Promise<{ default: LineText }>> = {
  u1: () => import('./units/u1.text'),
  u2: () => import('./units/u2.text'),
  u3: () => import('./units/u3.text'),
  u4: () => import('./units/u4.text'),
  u5: () => import('./units/u5.text'),
  u6: () => import('./units/u6.text'),
  u7: () => import('./units/u7.text'),
  u8: () => import('./units/u8.text'),
  u9: () => import('./units/u9.text'),
  u10: () => import('./units/u10.text'),
  u11: () => import('./units/u11.text'),
  u12: () => import('./units/u12.text'),
  u13: () => import('./units/u13.text'),
  u14: () => import('./units/u14.text'),
  u15: () => import('./units/u15.text'),
  u16: () => import('./units/u16.text'),
  u17: () => import('./units/u17.text'),
  u18: () => import('./units/u18.text'),
  u19: () => import('./units/u19.text'),
  u20: () => import('./units/u20.text'),
  u21: () => import('./units/u21.text'),
  u22: () => import('./units/u22.text'),
  u23: () => import('./units/u23.text'),
  u24: () => import('./units/u24.text'),
  u25: () => import('./units/u25.text'),
  u26: () => import('./units/u26.text'),
  u27: () => import('./units/u27.text'),
};

let loading: Promise<void> | null = null;
let ready = false;

/** Ya está cargado el texto de las líneas (se puede generar cualquier lección). */
export const linesReady = () => ready;

/**
 * Carga el texto de todas las líneas y lo pone en su sitio (PHRASES, las frases de cada línea,
 * las respuestas y los diálogos de cada lección). Se carga todo junto porque una lección usa
 * frases de las líneas anteriores y de las demás como opciones incorrectas, y el repaso las
 * mezcla. Llamarla varias veces no repite nada.
 */
export function loadLines(): Promise<void> {
  loading ??= Promise.all(UNITS.map((u) => TEXT[u.id]().then((m) => m.default))).then(
    (texts) => {
      if (ready) return;
      texts.forEach((text, i) => {
        const unit = UNITS[i];
        unit.phrases = text.phrases;
        for (const p of text.phrases) {
          PHRASES[p.id] = p;
          PHRASE_UNIT[p.id] = unit.id;
        }
        for (const [id, spoken] of Object.entries(text.oral ?? {})) if (PHRASES[id]) PHRASES[id].oral = spoken;
        for (const l of unit.lessons) {
          if (text.respond[l.id]) l.respond = text.respond[l.id];
          if (l.conversation) l.conversation.turns = text.turns[l.id] ?? [];
        }
      });
      ready = true;
    },
    (e) => {
      loading = null; // sin conexión: se reintenta la próxima vez
      throw e;
    },
  );
  return loading;
}

/** Todas las lecciones en el orden del camino. */
export const LESSONS: Lesson[] = UNITS.flatMap((u) => u.lessons);
export const LESSON_UNIT: Record<string, Unit> = {};
for (const unit of UNITS) for (const l of unit.lessons) LESSON_UNIT[l.id] = unit;

export const lessonById = (id: string) => LESSONS.find((l) => l.id === id);
export const lessonIndex = (id: string) => LESSONS.findIndex((l) => l.id === id);

export function resolve(ref: LineRef): Line {
  if (typeof ref !== 'string') return ref;
  const p = PHRASES[ref];
  if (!p) throw new Error(`Frase desconocida: ${ref}`);
  return p;
}

/** Ids de frases presentadas en las lecciones anteriores a `lessonId`. */
export function phrasesBefore(lessonId: string): string[] {
  const out: string[] = [];
  for (const l of LESSONS) {
    if (l.id === lessonId) break;
    out.push(...(l.phrases ?? []));
  }
  return out;
}

/** Palabras sueltas de las lecciones de vocabulario (frases de una sola ficha). */
export const WORD_IDS = new Set(LESSONS.filter((l) => l.kind === 'vocab').flatMap((l) => l.phrases ?? []));
export const isWord = (id: string) => WORD_IDS.has(id);

/** Tipo de sesión de una lección: una de vocabulario cuenta como una de aprender (puntos, sellos y ánimos). */
export const sessionKind = (l: Lesson) => (l.kind === 'vocab' ? 'learn' : l.kind);

/** Ids de frases presentadas en las lecciones completadas. */
export function learnedPhrases(completed: Record<string, unknown>): string[] {
  return LESSONS.filter((l) => completed[l.id]).flatMap((l) => l.phrases ?? []);
}

/**
 * Todo lo que se carga aparte y hace falta para estudiar: el texto de las líneas. Lo que genera
 * ejercicios o muestra inglés espera a esto (NeedsContent); se precarga al abrir la app.
 */
export const loadContent = loadLines;
