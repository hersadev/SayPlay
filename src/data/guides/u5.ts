import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Preguntar por un sitio',
    body: 'Para dirigirte a un desconocido se empieza con Excuse me, y luego Where’s…? o Is there… near here? Sorry es para pedir perdón, no para llamar la atención. La respuesta más útil: It’s not far (no está lejos) o It’s five minutes on foot (está a cinco minutos andando).',
    examples: [
      { en: 'Excuse me, where’s the station?', es: 'Perdone, ¿dónde está la estación?' },
      { en: 'Is there a chemist near here?', es: '¿Hay una farmacia cerca de aquí?' },
      { en: 'It’s five minutes on foot.', es: 'Está a cinco minutos andando' },
    ],
  },
  {
    title: 'El imperativo: dar indicaciones',
    body: 'Las indicaciones van en imperativo: el verbo en su forma base, sin sujeto (turn, go, take). Para el negativo, don’t delante. No es de mala educación: así se dan las indicaciones en inglés, y se suaviza con el tono o con please.',
    examples: [
      { en: 'Turn left at the lights.', es: 'Gira a la izquierda en el semáforo' },
      { en: 'Go straight on.', es: 'Sigue todo recto' },
      { en: 'Don’t cross here.', es: 'No cruces aquí' },
    ],
  },
  {
    title: 'Preposiciones de lugar',
    body: 'Next to, al lado de; opposite, enfrente de (sin of ni to); between A and B, entre dos cosas; in front of, delante de; behind, detrás de. Ojo con near: va sin of. Y on the corner es en la esquina de la calle; in the corner, en el rincón de una habitación.',
    examples: [
      { en: 'The bank is next to the café.', es: 'El banco está al lado del café' },
      { en: 'It’s opposite the park.', es: 'Está enfrente del parque' },
      { en: 'It’s between the bank and the post office.', es: 'Está entre el banco y correos' },
    ],
  },
  {
    title: 'Moverse en transporte',
    body: 'Get on y get off son subirse y bajarse del autobús o del tren; para un coche o un taxi, get in y get out of. Con take se dice qué transporte se coge y cuánto se tarda: take the Tube, it takes twenty minutes. En la estación se pide a single (solo ida) o a return (ida y vuelta).',
    examples: [
      { en: 'Get off at the next stop.', es: 'Bájate en la próxima parada' },
      { en: 'How long does it take?', es: '¿Cuánto se tarda?' },
      { en: 'A return to Oxford, please.', es: 'Un billete de ida y vuelta a Oxford, por favor' },
    ],
  },
];

export default guide;
