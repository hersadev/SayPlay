import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'El tercer condicional',
    body: 'Para imaginar un pasado distinto, que ya no tiene arreglo: if + past perfect, y would have + participio en la otra parte. Al hablar todo se contrae, y ojo, porque ’d vale por had y por would: If I’d known (had), I’d have come (would). Detrás de would have va siempre el participio.',
    examples: [
      { en: 'If I’d known, I would have come.', es: 'Si lo hubiera sabido, habría venido' },
      { en: 'We wouldn’t have got lost if we’d taken a map.', es: 'No nos habríamos perdido si hubiéramos llevado un mapa' },
      { en: 'What would you have done?', es: '¿Qué habrías hecho tú?' },
    ],
  },
  {
    title: 'Wish: ojalá',
    body: 'Wish va un tiempo hacia atrás. Para el presente, wish + pasado (I wish I had more time); con be, were para todas las personas, aunque al hablar se oye was. Para lo que sabes o puedes hacer, wish + could. Y para quejarte de lo que hace otro, wish + would.',
    examples: [
      { en: 'I wish I had more time.', es: 'Ojalá tuviera más tiempo' },
      { en: 'I wish I could swim.', es: 'Ojalá supiera nadar' },
      { en: 'I wish you would stop talking!', es: '¡A ver si te callas de una vez!' },
    ],
  },
  {
    title: 'Lamentar el pasado',
    body: 'Wish o if only (más intenso) + past perfect: lo que te habría gustado que pasara. Should have + participio dice lo que habría sido mejor hacer; shouldn’t have, lo que no. Could have + participio, lo que pudo pasar y no pasó.',
    examples: [
      { en: 'I wish I hadn’t said that.', es: 'Ojalá no hubiera dicho eso' },
      { en: 'If only we had left earlier!', es: '¡Ojalá hubiéramos salido antes!' },
      { en: 'I should have listened to you.', es: 'Debería haberte hecho caso' },
      { en: 'It could have been worse.', es: 'Podría haber sido peor' },
    ],
  },
  {
    title: 'Casi y menos mal',
    body: 'Nearly y almost van con el pasado: I nearly missed the train, aunque en español digamos «casi pierdo» en presente. Para el alivio: luckily, thank goodness.',
    examples: [
      { en: 'I nearly missed the train.', es: 'Casi pierdo el tren' },
      { en: 'Thank goodness you’re here!', es: '¡Menos mal que estás aquí!' },
    ],
  },
  {
    title: 'Pasar página',
    body: 'There’s no point + -ing: no tiene sentido hacer algo. It’s no use crying over spilt milk es nuestro «a lo hecho, pecho».',
    examples: [
      { en: 'There’s no point worrying about it.', es: 'No sirve de nada preocuparse' },
      { en: 'I’ve learnt my lesson.', es: 'He aprendido la lección' },
    ],
  },
];

export default guide;
