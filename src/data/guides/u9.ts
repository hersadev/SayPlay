import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Decir qué te duele',
    body: 'Hay tres maneras: con hurt (my back hurts, me duele la espalda), con have got + a + dolor en -ache (I’ve got a headache) o con sore (I’ve got a sore throat, me duele la garganta). Lo que duele es el sujeto, sin «me»: nunca «it hurts me the back».',
    examples: [
      { en: 'I’ve got a headache.', es: 'Me duele la cabeza' },
      { en: 'My back hurts.', es: 'Me duele la espalda' },
      { en: 'I don’t feel well.', es: 'No me encuentro bien' },
    ],
  },
  {
    title: 'Should: consejos',
    body: 'Should + verbo en su forma base, sin to, para aconsejar. Es igual para todas las personas (he should, nunca «he shoulds»), la negativa es shouldn’t y en la pregunta va delante: Should I…?',
    examples: [
      { en: 'You should stay in bed.', es: 'Deberías quedarte en la cama' },
      { en: 'You shouldn’t work today.', es: 'Hoy no deberías trabajar' },
      { en: 'Should I see a doctor?', es: '¿Debería ir al médico?' },
    ],
  },
  {
    title: 'Have to: obligaciones',
    body: 'Have to + verbo es tener que. A diferencia de should, se conjuga como un verbo normal: she has to, do I have to?, I don’t have to. Y ojo: don’t have to significa que no hace falta, no que esté prohibido.',
    examples: [
      { en: 'I have to take these pills.', es: 'Tengo que tomarme estas pastillas' },
      { en: 'She doesn’t have to go to work.', es: 'No tiene que ir a trabajar' },
      { en: 'Do I have to make an appointment?', es: '¿Tengo que pedir cita?' },
    ],
  },
  {
    title: 'Cuántas veces',
    body: 'Once (una vez), twice (dos veces) y, a partir de tres, número + times: three times. Detrás, a day, a week: twice a day, dos veces al día. Es lo que pondrá en las instrucciones de cualquier medicamento.',
    examples: [
      { en: 'Take one tablet twice a day.', es: 'Tome una pastilla dos veces al día' },
    ],
  },
  {
    title: 'El médico en el Reino Unido',
    body: 'El médico de cabecera es el GP y su consulta, a surgery. Para ir hay que pedir cita (make an appointment). La receta es a prescription; en la farmacia (the chemist’s) venden sin receta lo más básico, como el paracetamol.',
    examples: [
      { en: 'Do I need a prescription?', es: '¿Necesito receta?' },
      { en: 'Have you got anything for a cold?', es: '¿Tiene algo para el resfriado?' },
    ],
  },
];

export default guide;
