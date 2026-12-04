import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u3.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u3: Unit = {
  id: 'u3',
  line: 'Circle',
  title: 'Mi día',
  titleEn: 'My day',
  description: 'Cuenta tu rutina, di la hora y con qué frecuencia haces las cosas.',
  color: '#FFD300',
  level: 'A1',
  can: ['Contar mi rutina con el present simple', 'Decir y preguntar la hora', 'Poner la -s de he y she', 'Decir con qué frecuencia hago algo'],
  phrases: [],
  lessons: [
    { id: 'u3-l1', title: 'Mi rutina', kind: 'learn', phrases: ['u3-getup', 'u3-workin', 'u3-shestudies'] },
    { id: 'u3-l2', title: '¿Qué hora es?', kind: 'learn', phrases: ['u3-whattime', 'u3-halfpast', 'u3-quarterto', 'u3-oclock'], ear: ['full-fool'] },
    { id: 'u3-v1', title: 'El día a día', kind: 'vocab', phrases: ['u3-w-breakfast', 'u3-w-lunch', 'u3-w-dinner', 'u3-w-shower', 'u3-w-homework', 'u3-w-wakeup', 'u3-w-start', 'u3-w-finish', 'u3-w-early', 'u3-w-late'] },
    { id: 'u3-l3', title: 'Siempre, a veces, nunca', kind: 'learn', phrases: ['u3-always', 'u3-never', 'u3-often', 'u3-sometimes'] },
    { id: 'u3-l4', title: 'Lo que no hago', kind: 'learn', phrases: ['u3-dontlike', 'u3-doesntwork', 'u3-whatdoyoudo', 'u3-teacher'] },
    { id: 'u3-v2', title: 'Los días de la semana', kind: 'vocab', phrases: ['u3-w-monday', 'u3-w-tuesday', 'u3-w-wednesday', 'u3-w-thursday', 'u3-w-friday', 'u3-w-saturday', 'u3-w-sunday', 'u3-w-weekend', 'u3-w-today', 'u3-w-tomorrow'] },
    {
      id: 'u3-c',
      title: 'Charla en una fiesta',
      kind: 'conversation',
      conversation: {
        scene: 'Estás en una fiesta en casa de unos amigos. Oliver, al que no conoces, empieza a darte conversación.',
        partner: { name: 'Oliver', avatar: '👨🏻', voice: 'm' },
        turns: [],
      },
    },
  ],
};
