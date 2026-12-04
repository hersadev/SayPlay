import { WRITING, type WritingTask, type WritingText } from './writing';

/*
 * El texto de cada redacción (consigna, lista y modelo). Solo lo usa su pantalla, que se
 * descarga al abrirla: así la lista de data/writing.ts no carga con todo esto al arrancar.
 */

/** Las primeras llegan con el PET, en la zona 3 (fase 4 del ROADMAP). */
export const WRITING_TEXTS: Record<string, WritingText> = {};

/** Una redacción entera: lo que se ve en la lista y su texto. */
export function writingTask(id: string): WritingTask | undefined {
  const meta = WRITING.find((w) => w.id === id);
  const t = WRITING_TEXTS[id];
  return meta && t ? { ...meta, ...t } : undefined;
}
