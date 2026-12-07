import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Primer condicional: lo posible',
    body: 'If + presente, will + verbo: si pasa esto, pasará aquello. Detrás de if nunca va will, aunque hable del futuro. Si el if va al final, no lleva coma.',
    examples: [
      { en: 'If it rains, we’ll stay at home.', es: 'Si llueve, nos quedaremos en casa' },
      { en: 'I’ll call you if I’m late.', es: 'Te llamo si llego tarde' },
    ],
  },
  {
    title: 'Unless, when y as soon as',
    body: 'Unless es «a menos que», «si no», y va con el verbo en afirmativa: unless it rains = if it doesn’t rain. Como con if, detrás de when y as soon as va el presente aunque se hable del futuro: when I finish, cuando termine.',
    examples: [
      { en: 'We’ll go unless it rains.', es: 'Iremos a menos que llueva' },
      { en: 'I’ll text you as soon as I arrive.', es: 'Te escribo en cuanto llegue' },
      { en: 'When I finish, I’ll help you.', es: 'Cuando termine, te ayudo' },
    ],
  },
  {
    title: 'Segundo condicional: lo imaginario',
    body: 'If + pasado, would + verbo: para lo improbable o lo que no es así. El pasado no habla del pasado: if I had more time es «si tuviera más tiempo» (ahora). Would es nuestro condicional (viajaría) y se contrae: I’d, you’d.',
    examples: [
      { en: 'If I won the lottery, I’d travel the world.', es: 'Si me tocara la lotería, viajaría por el mundo' },
      { en: 'If I had more time, I’d learn the guitar.', es: 'Si tuviera más tiempo, aprendería a tocar la guitarra' },
      { en: 'What would you do?', es: '¿Qué harías tú?' },
    ],
  },
  {
    title: 'If I were you',
    body: 'Para aconsejar: If I were you…, yo que tú… Detrás de if, were vale para todas las personas, también para I.',
    examples: [
      { en: 'If I were you, I’d take the job.', es: 'Yo que tú, aceptaría el trabajo' },
      { en: 'I wouldn’t do that.', es: 'Yo no haría eso' },
    ],
  },
  {
    title: 'Por si acaso',
    body: 'Just in case, por si acaso. Otherwise, si no, de lo contrario. Y depend on, nunca «depend of».',
    examples: [
      { en: 'Take an umbrella just in case.', es: 'Llévate un paraguas por si acaso' },
      { en: 'It depends on the weather.', es: 'Depende del tiempo' },
    ],
  },
];

export default guide;
