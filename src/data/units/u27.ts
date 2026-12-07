import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u27.text.ts, que se carga aparte (loadLines, en data/index.ts).
 *
 * Es la línea del simulacro del First: cada lección de frases trabaja una parte del Use of
 * English y lleva el doble de ejercicios con su formato; la conversación es la prueba oral.
 */
export const u27: Unit = {
  id: 'u27',
  line: 'Cambridge',
  title: 'El simulacro',
  titleEn: 'Exam day',
  description: 'El último tren de la zona 4 lleva al examen: repasa las cuatro partes del Use of English con su formato y termina con la prueba oral.',
  color: '#5E9C8A',
  level: 'B2',
  mock: true,
  can: ['Elegir la palabra justa en las colocaciones (Part 1)', 'Completar con la palabra gramatical que falta (Part 2)', 'Formar palabras con prefijos y sufijos (Part 3)', 'Decir lo mismo con otras palabras (Part 4)', 'Desenvolverme en la prueba oral del First'],
  phrases: [],
  lessons: [
    { id: 'u27-l1', title: 'Part 1 · La palabra justa', kind: 'learn', phrases: ['u27-decision', 'u27-homework', 'u27-place', 'u27-attention'] },
    { id: 'u27-l2', title: 'Part 2 · Una palabra', kind: 'learn', phrases: ['u27-result', 'u27-order', 'u27-such', 'u27-matter'], ear: ['look-luck'] },
    { id: 'u27-v1', title: 'Formar palabras', kind: 'vocab', phrases: ['u27-w-impossible', 'u27-w-dishonest', 'u27-w-misunderstand', 'u27-w-independence', 'u27-w-unnecessary', 'u27-w-irregular', 'u27-w-careless', 'u27-w-disagreement', 'u27-w-illegal', 'u27-w-unemployed'] },
    { id: 'u27-l3', title: 'Part 3 · Formar palabras', kind: 'learn', phrases: ['u27-unbelievable', 'u27-unemployment', 'u27-carelessly', 'u27-improvement'] },
    { id: 'u27-l4', title: 'Part 4 · Dilo de otra manera', kind: 'learn', phrases: ['u27-unless', 'u27-better', 'u27-rather', 'u27-after'] },
    { id: 'u27-v2', title: 'El examen', kind: 'vocab', phrases: ['u27-w-candidate', 'u27-w-examiner', 'u27-w-mark', 'u27-w-fail', 'u27-w-grade', 'u27-w-certificate', 'u27-w-revise', 'u27-w-cheat', 'u27-w-nervous', 'u27-w-result'] },
    { id: 'u27-l5', title: 'La prueba oral', kind: 'learn', phrases: ['u27-repeat', 'u27-think', 'u27-moveon', 'u27-pictures'] },
    { id: 'u27-v3', title: 'Ciudad de sabios', kind: 'vocab', phrases: ['u27-w-scholar', 'u27-w-research', 'u27-w-professor', 'u27-w-scientist', 'u27-w-discovery', 'u27-w-theory', 'u27-w-experiment', 'u27-w-laboratory', 'u27-w-genius', 'u27-w-knowledge'] },
    {
      id: 'u27-c',
      title: 'La prueba oral',
      kind: 'conversation',
      conversation: {
        scene: 'Día del examen en Cambridge. Entras en la sala de la prueba oral y la examinadora, Mrs Patel, empieza con unas preguntas sobre ti.',
        partner: { name: 'Mrs Patel', avatar: '👩🏽‍🏫', voice: 'f' },
        turns: [],
      },
    },
  ],
};
