import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'To be: ser y estar a la vez',
    body: 'El inglés tiene un solo verbo para «ser» y «estar»: to be. En presente tiene tres formas: am con I, is con he, she e it, y are con you, we y they. Al hablar casi siempre se contrae con el sujeto, y en la app valen igual la forma corta y la larga.',
    examples: [
      { en: 'I’m Laura. (I am Laura.)', es: 'Soy Laura' },
      { en: 'She’s from London.', es: 'Es de Londres' },
      { en: 'We’re fine, thanks.', es: 'Estamos bien, gracias' },
    ],
  },
  {
    title: 'El sujeto no se quita nunca',
    body: 'En español el verbo ya dice quién es («soy de España»), pero en inglés el sujeto es obligatorio: I’m from Spain, nunca «am from Spain». Tampoco se puede quitar el verbo: «She from London» está mal. Para hablar de una cosa, it: It’s late.',
    examples: [
      { en: 'I’m from Spain.', es: 'Soy de España' },
      { en: 'It’s three o’clock.', es: 'Son las tres' },
    ],
  },
  {
    title: 'Preguntas y negativas con be',
    body: 'Para preguntar, el verbo pasa delante del sujeto: you are → are you? Para negar, se añade not, que también se contrae: isn’t, aren’t. Con I solo hay I’m not. Las preguntas con where, what o how ponen la palabra interrogativa delante, y la preposición suele quedarse al final.',
    examples: [
      { en: 'Is he English?', es: '¿Es inglés?' },
      { en: 'I’m not English.', es: 'No soy inglés' },
      { en: 'Where are you from?', es: '¿De dónde eres?' },
    ],
  },
  {
    title: 'Un solo you',
    body: 'El inglés no distingue entre tú, usted, vosotros y ustedes: todo es you. La cortesía se pone con otras cosas: please, thank you, sorry y formas más suaves para pedir, como could. Un please de menos se nota mucho más que en español.',
    examples: [
      { en: 'How are you?', es: '¿Cómo estás? / ¿Cómo está usted?' },
      { en: 'Excuse me, where’s the station?', es: 'Disculpe, ¿dónde está la estación?' },
    ],
  },
  {
    title: 'Saludos según la hora',
    body: 'Good morning hasta mediodía, good afternoon hasta las cinco o las seis y good evening a partir de ahí, siempre al llegar. Good night solo se dice al despedirse por la noche o al irse a dormir. Hello y hi valen a cualquier hora.',
    examples: [
      { en: 'Good evening!', es: 'Buenas noches (al llegar)' },
      { en: 'Good night!', es: 'Buenas noches (al irse)' },
    ],
  },
];

export default guide;
