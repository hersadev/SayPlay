import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Used to y would: lo que hacías antes',
    body: 'Used to + verbo cuenta costumbres y estados del pasado que ya no siguen: I used to live in Oxford. En la negativa y en la pregunta va sin -d, porque el pasado ya lo lleva did: I didn’t use to, did you use to? Would también vale para costumbres, pero solo para acciones repetidas, no para estados: we would spend every summer by the sea, pero nunca «I would live there». Para el presente no hay used to: se dice usually.',
    examples: [
      { en: 'I used to live in Oxford.', es: 'Antes vivía en Oxford' },
      { en: 'I didn’t use to like coffee.', es: 'Antes no me gustaba el café' },
      { en: 'We would spend every summer by the sea.', es: 'Pasábamos todos los veranos junto al mar' },
    ],
  },
  {
    title: 'Be used to y get used to: acostumbrarse',
    body: 'Be used to es estar acostumbrado y get used to, acostumbrarse. En los dos, to es una preposición: detrás va un nombre o un verbo en -ing, nunca el infinitivo. Cuidado con confundirlos con used to: she used to drive (antes conducía) no es she is used to driving (está acostumbrada a conducir).',
    examples: [
      { en: 'I’m used to getting up early.', es: 'Estoy acostumbrado a madrugar' },
      { en: 'I can’t get used to the weather.', es: 'No consigo acostumbrarme al tiempo' },
      { en: 'You’ll soon get used to it.', es: 'Pronto te acostumbrarás' },
    ],
  },
  {
    title: 'Relativos entre comas',
    body: 'Entre comas va información extra, que se podría quitar sin que la frase pierda el sentido. Ahí se usan who (personas), which (cosas), whose (cuyo) y where (lugares), pero nunca that, y el relativo no se puede omitir. Al hablar, las comas son pausas.',
    examples: [
      { en: 'Oxford, which is very old, is full of students.', es: 'Oxford, que es muy antigua, está llena de estudiantes' },
      { en: 'My sister, who lives in Leeds, is a doctor.', es: 'Mi hermana, que vive en Leeds, es médica' },
      { en: 'My tutor, whose name was Clara, was brilliant.', es: 'Mi tutora, que se llamaba Clara, era genial' },
    ],
  },
  {
    title: 'Ya no',
    body: 'Not… any more va al final de la frase y es lo normal al hablar; no longer es más formal y va delante del verbo (o detrás de be). Y para decir que algo no ha cambiado nada, at all refuerza la negativa: en inglés no hay doble negación.',
    examples: [
      { en: 'I don’t live there any more.', es: 'Ya no vivo allí' },
      { en: 'The bookshop is no longer there.', es: 'La librería ya no está' },
      { en: 'It hasn’t changed at all.', es: 'No ha cambiado nada' },
    ],
  },
  {
    title: 'Ponerse al día',
    body: 'Para un reencuentro: Long time no see! (informal) o It’s been ages! Catch up es ponerse al día, y keep in touch, seguir en contacto.',
    examples: [
      { en: 'I hardly recognised you!', es: '¡Casi no te reconozco!' },
      { en: 'Let’s catch up soon.', es: 'A ver si nos ponemos al día pronto' },
    ],
  },
];

export default guide;
