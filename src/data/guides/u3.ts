import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Present simple: la rutina',
    body: 'Para lo que haces habitualmente, lo que es siempre así y los horarios, el inglés usa el present simple: el verbo tal cual (I work, they live). Solo cambia con he, she e it, que llevan -s. Es la letra que más se olvida: «she work» suena tan raro como «ella trabajo».',
    examples: [
      { en: 'I work in an office.', es: 'Trabajo en una oficina' },
      { en: 'She works in a shop.', es: 'Trabaja en una tienda' },
    ],
  },
  {
    title: 'La -s de he, she e it',
    body: 'Casi siempre se añade -s (works). Con -s, -sh, -ch, -x y -o, -es (watches, goes). Si acaba en consonante + y, la y pasa a -ies (studies), pero no tras vocal (plays). Have es irregular: has. Se pronuncia [s] tras p, t, k (works), [ɪz] tras sonidos de s o ch (watches) y [z] en el resto (lives).',
    examples: [
      { en: 'He goes to work by bus.', es: 'Va al trabajo en autobús' },
      { en: 'She studies English.', es: 'Estudia inglés' },
      { en: 'He watches TV.', es: 'Ve la tele' },
    ],
  },
  {
    title: 'Preguntas y negativas con do',
    body: 'El present simple necesita un ayudante para preguntar y negar: do, o does con he, she e it. Cuando aparece does, la -s se va del verbo: Does she work…?, She doesn’t work. Decir «she doesn’t works» o «does she works?» es el error más común.',
    examples: [
      { en: 'Do you live near here?', es: '¿Vives cerca de aquí?' },
      { en: 'She doesn’t work on Sundays.', es: 'No trabaja los domingos' },
      { en: 'I don’t like Mondays.', es: 'No me gustan los lunes' },
    ],
  },
  {
    title: 'Siempre, a veces, nunca',
    body: 'Always (siempre), usually (normalmente), often (a menudo), sometimes (a veces) y never (nunca) van delante del verbo, pero detrás de be: I always have tea, I’m always late. Sometimes también puede ir al principio. Never ya es negativo, así que no lleva don’t.',
    examples: [
      { en: 'I always have tea for breakfast.', es: 'Siempre desayuno té' },
      { en: 'He never drinks coffee.', es: 'Nunca bebe café' },
      { en: 'I’m always late.', es: 'Siempre llego tarde' },
    ],
  },
  {
    title: 'La hora',
    body: 'Hasta la media se cuenta desde la hora que ha pasado (past) y después, hasta la que viene (to): quarter past ten (10:15), half past ten (10:30), quarter to eleven (10:45). Las en punto, con o’clock. Para la hora de algo se usa at: at seven.',
    examples: [
      { en: 'It’s half past eight.', es: 'Son las ocho y media' },
      { en: 'It’s quarter to ten.', es: 'Son las diez menos cuarto' },
      { en: 'I get up at seven.', es: 'Me levanto a las siete' },
    ],
  },
];

export default guide;
