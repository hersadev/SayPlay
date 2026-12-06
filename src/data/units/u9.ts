import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u9.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u9: Unit = {
  id: 'u9',
  line: 'Metropolitan',
  title: 'En el médico',
  titleEn: 'At the doctor’s',
  description: 'Di qué te duele, pide y da consejos con should y entiende lo que tienes que hacer.',
  color: '#9B0056',
  level: 'A2',
  can: ['Decir qué me duele y cómo me encuentro', 'Dar y pedir consejo con should', 'Hablar de obligaciones con have to y don’t have to', 'Pedir algo en la farmacia'],
  phrases: [],
  lessons: [
    { id: 'u9-l1', title: '¿Qué te pasa?', kind: 'learn', phrases: ['u9-matter', 'u9-headache', 'u9-back', 'u9-feelwell'] },
    { id: 'u9-l2', title: 'Should', kind: 'learn', phrases: ['u9-stayinbed', 'u9-shouldnt', 'u9-shouldi', 'u9-water'], ear: ['pot-port'] },
    { id: 'u9-v1', title: 'El cuerpo', kind: 'vocab', phrases: ['u9-w-head', 'u9-w-stomach', 'u9-w-back', 'u9-w-arm', 'u9-w-leg', 'u9-w-hand', 'u9-w-foot', 'u9-w-knee', 'u9-w-throat', 'u9-w-tooth'] },
    { id: 'u9-l3', title: 'Have to', kind: 'learn', phrases: ['u9-pills', 'u9-doesnthaveto', 'u9-appointment', 'u9-twice'] },
    { id: 'u9-l4', title: 'En la farmacia', kind: 'learn', phrases: ['u9-cold', 'u9-prescription', 'u9-allergic', 'u9-getwell'] },
    { id: 'u9-v2', title: 'La salud', kind: 'vocab', phrases: ['u9-w-nurse', 'u9-w-medicine', 'u9-w-pill', 'u9-w-fever', 'u9-w-cough', 'u9-w-flu', 'u9-w-ill', 'u9-w-sick', 'u9-w-dentist', 'u9-w-hospital'] },
    {
      id: 'u9-c',
      title: 'En la consulta',
      kind: 'conversation',
      conversation: {
        scene: 'Llevas dos días con fiebre. Por fin tienes cita con la doctora Shaw, tu médica de cabecera.',
        partner: { name: 'Dr Shaw', avatar: '👩🏾‍⚕️', voice: 'f' },
        turns: [],
      },
    },
  ],
};
