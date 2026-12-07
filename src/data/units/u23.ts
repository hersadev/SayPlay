import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u23.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u23: Unit = {
  id: 'u23',
  line: 'Manchester',
  title: 'Quejas y trámites',
  titleEn: 'I’d like to complain',
  description: 'Algo se ha estropeado y toca reclamar: pide que te arreglen las cosas, escribe con el registro formal y no te rindas con educación.',
  color: '#C2185B',
  level: 'B2',
  can: ['Decir lo que me hacen otros con have something done', 'Poner una reclamación en una tienda o por teléfono', 'Escribir un correo formal de queja', 'Resolver trámites y papeleo', 'Mantenerme firme sin perder la educación'],
  phrases: [],
  lessons: [
    { id: 'u23-l1', title: 'Que te lo hagan', kind: 'learn', phrases: ['u23-haircut', 'u23-repaired', 'u23-eyes', 'u23-delivered'] },
    { id: 'u23-l2', title: 'Quiero reclamar', kind: 'learn', phrases: ['u23-complaint', 'u23-refund', 'u23-faulty', 'u23-manager'], ear: ['fan-van'] },
    { id: 'u23-v1', title: 'Reclamaciones', kind: 'vocab', phrases: ['u23-w-complaint', 'u23-w-refund', 'u23-w-faulty', 'u23-w-guarantee', 'u23-w-exchange', 'u23-w-damaged', 'u23-w-compensation', 'u23-w-replacement', 'u23-w-delivery', 'u23-w-invoice'] },
    { id: 'u23-l3', title: 'Por escrito', kind: 'learn', phrases: ['u23-writing', 'u23-grateful', 'u23-forward', 'u23-attached'] },
    { id: 'u23-l4', title: 'Trámites', kind: 'learn', phrases: ['u23-form', 'u23-appointment', 'u23-proof', 'u23-hold'] },
    { id: 'u23-v2', title: 'Papeleo', kind: 'vocab', phrases: ['u23-w-form', 'u23-w-appointment', 'u23-w-signature', 'u23-w-document', 'u23-w-application', 'u23-w-council', 'u23-w-tax', 'u23-w-account', 'u23-w-postcode', 'u23-w-renew'] },
    { id: 'u23-l5', title: 'Firme y educado', kind: 'learn', phrases: ['u23-enough', 'u23-sortout', 'u23-apologies', 'u23-further'] },
    { id: 'u23-v3', title: 'La ciudad industrial', kind: 'vocab', phrases: ['u23-w-mill', 'u23-w-factory', 'u23-w-canal', 'u23-w-warehouse', 'u23-w-industry', 'u23-w-cotton', 'u23-w-brick', 'u23-w-chimney', 'u23-w-tram', 'u23-w-stadium'] },
    {
      id: 'u23-c',
      title: 'En la tienda de móviles',
      kind: 'conversation',
      conversation: {
        scene: 'Tu móvil nuevo se apaga solo desde el primer día. Vuelves a la tienda del centro de Mánchester, donde te atiende Dan.',
        partner: { name: 'Dan', avatar: '👨🏽‍💼', voice: 'm' },
        turns: [],
      },
    },
  ],
};
