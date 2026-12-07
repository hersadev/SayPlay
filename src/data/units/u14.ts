import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u14.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u14: Unit = {
  id: 'u14',
  line: 'Lioness',
  title: 'Contar historias',
  titleEn: 'What happened?',
  description: 'Cuenta lo que te pasó con el past continuous y el past perfect, ordena el relato y reacciona a las historias de los demás.',
  color: '#FFA600',
  level: 'B1',
  can: ['Decir lo que estaba haciendo en un momento del pasado', 'Contar una acción que interrumpe otra con when y while', 'Usar el past perfect para lo que pasó antes', 'Ordenar una anécdota con at first, suddenly e in the end', 'Reaccionar a lo que me cuentan'],
  phrases: [],
  lessons: [
    { id: 'u14-l1', title: 'Estaba haciendo…', kind: 'learn', phrases: ['u14-whatdoing', 'u14-watching', 'u14-sleeping', 'u14-listening'], ear: ['sue-zoo'] },
    { id: 'u14-l2', title: 'When y while', kind: 'learn', phrases: ['u14-rang', 'u14-while', 'u14-accident', 'u14-cut'] },
    { id: 'u14-v1', title: 'Sucesos', kind: 'vocab', phrases: ['u14-w-accident', 'u14-w-fire', 'u14-w-thief', 'u14-w-police', 'u14-w-witness', 'u14-w-wallet', 'u14-w-ambulance', 'u14-w-injured', 'u14-w-lucky', 'u14-w-strange'] },
    { id: 'u14-l3', title: 'Ya se había ido', kind: 'learn', phrases: ['u14-left', 'u14-hadnt', 'u14-forgotten', 'u14-snow'] },
    { id: 'u14-l4', title: 'Contar una anécdota', kind: 'learn', phrases: ['u14-guess', 'u14-atfirst', 'u14-suddenly', 'u14-intheend'] },
    { id: 'u14-v2', title: 'Para contar', kind: 'vocab', phrases: ['u14-w-suddenly', 'u14-w-finally', 'u14-w-luckily', 'u14-w-unfortunately', 'u14-w-afterwards', 'u14-w-meanwhile', 'u14-w-happen', 'u14-w-notice', 'u14-w-realise', 'u14-w-shout'] },
    { id: 'u14-l5', title: 'Reaccionar', kind: 'learn', phrases: ['u14-next', 'u14-kidding', 'u14-awful', 'u14-luckily'] },
    {
      id: 'u14-c',
      title: 'Una noche movida',
      kind: 'conversation',
      conversation: {
        scene: 'En el tren de la Lioness hacia Watford, tu amiga Chloe te pregunta por qué llegaste tan tarde ayer a su fiesta.',
        partner: { name: 'Chloe', avatar: '👩🏼', voice: 'f' },
        turns: [],
      },
    },
  ],
};
