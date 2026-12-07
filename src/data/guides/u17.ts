import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Must: obligación, deducción y recomendación',
    body: 'Must + verbo sin to. No cambia con he ni con she. Sirve para una obligación fuerte o una norma, para deducir algo casi seguro (debes de estar cansado) y para recomendar con entusiasmo.',
    examples: [
      { en: 'You must wear a seatbelt.', es: 'Es obligatorio llevar el cinturón' },
      { en: 'You must be tired.', es: 'Debes de estar cansado' },
      { en: 'You must see this film!', es: '¡Tienes que ver esta peli!' },
    ],
  },
  {
    title: 'Mustn’t no es don’t have to',
    body: 'Es la trampa de esta línea. Mustn’t prohíbe: no se puede. Don’t have to (o needn’t) dice que no hace falta: puedes hacerlo si quieres. You mustn’t come es «no vengas»; you don’t have to come, «no hace falta que vengas».',
    examples: [
      { en: 'You mustn’t smoke here.', es: 'Aquí no se puede fumar' },
      { en: 'You don’t have to come.', es: 'No hace falta que vengas' },
      { en: 'You needn’t print your ticket.', es: 'No hace falta imprimir el billete' },
    ],
  },
  {
    title: 'Have to: la obligación que pone otro',
    body: 'Have to se conjuga como un verbo normal: she has to, do I have to…?, I don’t have to. Must casi no se usa en preguntas ni tiene pasado: en pasado, had to. Have got to es lo mismo, más informal.',
    examples: [
      { en: 'Do I have to pay now?', es: '¿Tengo que pagar ahora?' },
      { en: 'I had to wait for an hour.', es: 'Tuve que esperar una hora' },
      { en: 'Sorry, I’ve got to go.', es: 'Perdona, me tengo que ir' },
    ],
  },
  {
    title: 'Permiso: be allowed to',
    body: 'Be allowed to, estar permitido, tener permiso. Am I allowed to…? pregunta si se puede; not allowed, que no se puede. Can y can’t sirven para lo mismo, de forma más informal.',
    examples: [
      { en: 'Am I allowed to take photos?', es: '¿Se pueden hacer fotos?' },
      { en: 'You’re not allowed to park here.', es: 'Aquí no está permitido aparcar' },
      { en: 'You can’t take liquids on the plane.', es: 'No se pueden llevar líquidos en el avión' },
    ],
  },
  {
    title: 'Las normas del piso',
    body: 'It’s your turn, te toca. Take turns, turnarse. Keep the noise down, no hacer ruido. En un piso compartido británico, la leche y el turno de la limpieza son sagrados.',
    examples: [
      { en: 'It’s your turn to clean the bathroom.', es: 'Te toca limpiar el baño' },
      { en: 'We take turns to buy milk.', es: 'Nos turnamos para comprar la leche' },
    ],
  },
];

export default guide;
