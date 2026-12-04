import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u2.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u2: Unit = {
  id: 'u2',
  line: 'Central',
  title: 'Mi familia',
  titleEn: 'My family',
  description: 'Presenta a tu familia, cuenta hasta veinte y di tu edad.',
  color: '#E32017',
  level: 'A1',
  can: ['Presentar a mi familia', 'Decir lo que tengo con have got', 'Usar my, your, his, her, our y their', 'Contar y decir mi edad'],
  phrases: [],
  lessons: [
    { id: 'u2-l1', title: 'Esta es mi familia', kind: 'learn', phrases: ['u2-mum', 'u2-brother', 'u2-hisname', 'u2-parents'] },
    { id: 'u2-l2', title: 'Have got', kind: 'learn', phrases: ['u2-ivegot', 'u2-shesgot', 'u2-haveyougot', 'u2-noihavent'] },
    { id: 'u2-v1', title: 'La familia', kind: 'vocab', phrases: ['u2-w-mother', 'u2-w-father', 'u2-w-son', 'u2-w-daughter', 'u2-w-husband', 'u2-w-wife', 'u2-w-grandmother', 'u2-w-grandfather', 'u2-w-aunt', 'u2-w-cousin'] },
    { id: 'u2-l3', title: '¿Cuántos años tienes?', kind: 'learn', phrases: ['u2-howold', 'u2-im25', 'u2-son', 'u2-phone'], ear: ['very-berry'] },
    { id: 'u2-v2', title: 'Los números', kind: 'vocab', phrases: ['u2-w-three', 'u2-w-four', 'u2-w-five', 'u2-w-six', 'u2-w-seven', 'u2-w-eight', 'u2-w-nine', 'u2-w-eleven', 'u2-w-twelve', 'u2-w-twenty'] },
    { id: 'u2-l4', title: '¿De quién es?', kind: 'learn', phrases: ['u2-ourhouse', 'u2-theirdog', 'u2-yourbag', 'u2-annas'] },
    {
      id: 'u2-c',
      title: 'La foto de familia',
      kind: 'conversation',
      conversation: {
        scene: 'Tu compañera de piso, Priya, ve en tu móvil una foto de tu familia y quiere saber quién es quién.',
        partner: { name: 'Priya', avatar: '👩🏽', voice: 'f' },
        turns: [],
      },
    },
  ],
};
