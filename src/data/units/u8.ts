import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u8.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u8: Unit = {
  id: 'u8',
  line: 'Bakerloo',
  title: 'Planes',
  titleEn: 'Making plans',
  description: 'Cuenta tus planes con going to, decide en el momento con will, invita y di que no sin quedar mal.',
  color: '#B36305',
  level: 'A2',
  can: ['Hablar de mis planes con be going to', 'Decidir, ofrecer y prometer con will', 'Invitar y proponer planes', 'Aceptar y rechazar con educación'],
  phrases: [],
  lessons: [
    { id: 'u8-l1', title: 'Going to', kind: 'learn', phrases: ['u8-visitaunt', 'u8-thisweekend', 'u8-notbuy', 'u8-clouds'] },
    { id: 'u8-l2', title: 'Will', kind: 'learn', phrases: ['u8-illhelp', 'u8-fish', 'u8-sunnytomorrow', 'u8-wontbelate'] },
    { id: 'u8-v1', title: 'Celebraciones y planes', kind: 'vocab', phrases: ['u8-w-wedding', 'u8-w-birthday', 'u8-w-picnic', 'u8-w-barbecue', 'u8-w-trip', 'u8-w-festival', 'u8-w-show', 'u8-w-meal', 'u8-w-date', 'u8-w-invitation'] },
    { id: 'u8-l3', title: 'Invitar', kind: 'learn', phrases: ['u8-fancy', 'u8-party', 'u8-shallwe', 'u8-meetatseven'], ear: ['yes-jess'] },
    { id: 'u8-l4', title: 'Sí y no', kind: 'learn', phrases: ['u8-idlove', 'u8-afraid', 'u8-anothertime', 'u8-soundsgreat'] },
    { id: 'u8-v2', title: 'Cuándo y cómo', kind: 'vocab', phrases: ['u8-w-tonight', 'u8-w-later', 'u8-w-soon', 'u8-w-next', 'u8-w-plan', 'u8-w-invite', 'u8-w-celebrate', 'u8-w-cancel', 'u8-w-busy', 'u8-w-promise'] },
    {
      id: 'u8-c',
      title: 'Planes para el domingo',
      kind: 'conversation',
      conversation: {
        scene: 'Viernes por la tarde. Tu amigo Ravi te llama para hacer planes para el fin de semana.',
        partner: { name: 'Ravi', avatar: '👨🏽', voice: 'm' },
        turns: [],
      },
    },
  ],
};
