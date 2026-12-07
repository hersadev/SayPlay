import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u18.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u18: Unit = {
  id: 'u18',
  line: 'Suffragette',
  title: 'Se hizo, me dijo',
  titleEn: 'It was built by…',
  description: 'La pasiva para hablar de monumentos, inventos y robos, y el estilo indirecto para contar lo que te dijeron y pasar un recado.',
  color: '#18A95D',
  level: 'B1',
  can: ['Usar la pasiva en presente y en pasado', 'Decir quién hizo algo con by', 'Contar lo que alguien dijo con say y tell', 'Tomar y pasar un recado', 'Visitar un monumento y entender lo que se cuenta de él'],
  phrases: [],
  lessons: [
    { id: 'u18-l1', title: 'Se hace, se habla', kind: 'learn', phrases: ['u18-made', 'u18-spoken', 'u18-called', 'u18-included'] },
    { id: 'u18-l2', title: 'Se hizo', kind: 'learn', phrases: ['u18-built', 'u18-painted', 'u18-stolen', 'u18-born'] },
    { id: 'u18-v1', title: 'Monumentos', kind: 'vocab', phrases: ['u18-w-castle', 'u18-w-palace', 'u18-w-tower', 'u18-w-statue', 'u18-w-cathedral', 'u18-w-monument', 'u18-w-gallery', 'u18-w-guide', 'u18-w-tour', 'u18-w-century'] },
    { id: 'u18-l3', title: 'Me dijo que…', kind: 'learn', phrases: ['u18-saidtired', 'u18-told', 'u18-wouldcall', 'u18-asked'], ear: ['hurt-heart'] },
    { id: 'u18-l4', title: 'Recados', kind: 'learn', phrases: ['u18-message', 'u18-callher', 'u18-notworry', 'u18-whatsay'] },
    { id: 'u18-v2', title: 'Hacer y crear', kind: 'vocab', phrases: ['u18-w-build', 'u18-w-design', 'u18-w-invent', 'u18-w-discover', 'u18-w-destroy', 'u18-w-paint', 'u18-w-produce', 'u18-w-grow', 'u18-w-sell', 'u18-w-repair'] },
    { id: 'u18-l5', title: 'De visita', kind: 'learn', phrases: ['u18-closed', 'u18-nophotos', 'u18-designed', 'u18-vote'] },
    {
      id: 'u18-c',
      title: 'Un recado para la jefa',
      kind: 'conversation',
      conversation: {
        scene: 'Trabajas en la recepción de un museo junto a la Suffragette. Tu jefa, la señora Jones, vuelve de comer y te pregunta si ha llamado alguien.',
        partner: { name: 'Ms Jones', avatar: '👩🏼‍💼', voice: 'f' },
        turns: [],
      },
    },
  ],
};
