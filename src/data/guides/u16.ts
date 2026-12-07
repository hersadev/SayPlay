import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: '¿Qué es un phrasal verb?',
    body: 'Un verbo más una partícula (up, off, out, away…) que, juntos, significan otra cosa: give es dar, pero give up es rendirse. Se aprenden como palabras nuevas. Al conjugarlos solo cambia el verbo: she looks after, he grew up.',
    examples: [
      { en: 'She looks after her grandmother.', es: 'Cuida de su abuela (ella)' },
      { en: 'I grew up in Madrid.', es: 'Me crié en Madrid' },
    ],
  },
  {
    title: 'Dónde va el pronombre',
    body: 'Si el phrasal verb lleva complemento, la partícula puede ir antes o después del nombre: turn off the light, turn the light off. Pero con un pronombre (it, them, me, you) la partícula va siempre detrás: throw it away, nunca «throw away it».',
    examples: [
      { en: 'Can you turn off the light?', es: '¿Puedes apagar la luz?' },
      { en: 'Don’t throw it away!', es: '¡No lo tires!' },
      { en: 'I’ll pick you up at eight.', es: 'Te recojo a las ocho' },
    ],
  },
  {
    title: 'Los que no se separan',
    body: 'Algunos no se separan nunca: look after, get on with, take after, run out of. El complemento va siempre detrás: look after her, nunca «look her after».',
    examples: [
      { en: 'I get on well with my sister.', es: 'Me llevo bien con mi hermana' },
      { en: 'He takes after his dad.', es: 'Ha salido a su padre' },
      { en: 'We’ve run out of milk.', es: 'Se nos ha acabado la leche' },
    ],
  },
  {
    title: 'Planes que cambian',
    body: 'Put off, aplazar; call off, suspender; turn up, presentarse; call back, devolver la llamada.',
    examples: [
      { en: 'Let’s put off the meeting until Friday.', es: 'Aplacemos la reunión hasta el viernes' },
      { en: 'The match has been called off.', es: 'Han suspendido el partido' },
      { en: 'He didn’t turn up.', es: 'No se presentó' },
    ],
  },
  {
    title: 'Las partículas dan pistas',
    body: 'Up suele indicar que algo se completa (tidy up, give up); off, que algo se para o se va (turn off, set off); out, que sale o se acaba (run out, find out); back, que vuelve (call back, come back).',
    examples: [
      { en: 'I need to tidy up my room.', es: 'Tengo que ordenar mi cuarto' },
      { en: 'Don’t give up!', es: '¡No te rindas!' },
    ],
  },
];

export default guide;
