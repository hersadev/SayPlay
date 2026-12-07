import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Algo que empezó y sigue',
    body: 'Para lo que empezó en el pasado y dura hasta ahora, el español usa el presente (vivo aquí desde marzo) o «llevar» (llevo dos años aquí). El inglés usa el present perfect: I’ve lived here since March. Nunca «I live here since March».',
    examples: [
      { en: 'How long have you lived here?', es: '¿Cuánto tiempo llevas viviendo aquí?' },
      { en: 'I’ve lived here since March.', es: 'Vivo aquí desde marzo' },
    ],
  },
  {
    title: 'For y since',
    body: 'For va con lo que dura: for ten years, for a week, for ages. Since va con el momento en que empezó: since March, since Monday, since I was a child.',
    examples: [
      { en: 'We’ve known each other for ten years.', es: 'Nos conocemos desde hace diez años' },
      { en: 'I’ve played the piano since I was a child.', es: 'Toco el piano desde niño' },
      { en: 'I haven’t seen you for ages!', es: '¡Hace siglos que no te veo!' },
    ],
  },
  {
    title: 'El present perfect continuous',
    body: 'Have been + -ing es nuestro «llevar + gerundio»: subraya cuánto dura una actividad que sigue, o que acaba de terminar y se nota. Con verbos de estado (know, like, have de tener) no se usa: I’ve known him for years.',
    examples: [
      { en: 'I’ve been waiting for twenty minutes.', es: 'Llevo veinte minutos esperando' },
      { en: 'It’s been raining all day.', es: 'Lleva lloviendo todo el día' },
      { en: 'You look tired. What have you been doing?', es: 'Pareces cansado. ¿Qué has estado haciendo?' },
    ],
  },
  {
    title: 'It’s the first time…',
    body: 'Detrás de it’s the first time va el present perfect, no el presente: it’s the first time I’ve done this, es la primera vez que hago esto.',
    examples: [
      { en: 'It’s the first time I’ve done this.', es: 'Es la primera vez que hago esto' },
    ],
  },
  {
    title: 'Ponerse al día',
    body: 'Para reencontrarte con alguien: What have you been up to?, ¿qué has hecho últimamente? Se contesta con lately o recently y el present perfect, y se despide uno con Let’s keep in touch!',
    examples: [
      { en: 'What have you been up to?', es: '¿Qué has hecho últimamente?' },
      { en: 'I’ve been really busy lately.', es: 'Últimamente he estado muy liado' },
      { en: 'Let’s keep in touch!', es: '¡No perdamos el contacto!' },
    ],
  },
];

export default guide;
