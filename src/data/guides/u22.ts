import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Deducir el presente',
    body: 'Must para lo que deduces con casi total seguridad (you must be starving), might, may o could para lo posible, y can’t para lo imposible. Ojo: lo contrario de must be no es mustn’t be, que solo sirve para prohibir, sino can’t be. Para lo que está pasando, must be + -ing.',
    examples: [
      { en: 'You must be starving!', es: '¡Debes de estar muerto de hambre!' },
      { en: 'She might be at home.', es: 'Puede que esté en casa' },
      { en: 'That can’t be right.', es: 'Eso no puede ser' },
    ],
  },
  {
    title: 'Deducir el pasado',
    body: 'El mismo modal + have + participio: must have (seguro que sí), might have o may have (puede que sí), can’t have o couldn’t have (seguro que no). Al hablar se reduce mucho: musta, mighta.',
    examples: [
      { en: 'Someone must have taken it.', es: 'Alguien ha tenido que cogerlo' },
      { en: 'They might have missed the bus.', es: 'Puede que hayan perdido el autobús' },
      { en: 'He can’t have gone far.', es: 'No puede haber ido lejos' },
    ],
  },
  {
    title: '¿Cómo de seguro estás?',
    body: 'De más a menos seguro: be bound to (seguro que), chances are (lo más probable es que), may well (bien puede), I doubt it (lo dudo). Doubt se pronuncia sin la b.',
    examples: [
      { en: 'She’s bound to know.', es: 'Seguro que ella lo sabe' },
      { en: 'Chances are he forgot.', es: 'Lo más probable es que se le olvidara' },
      { en: 'It may well be true.', es: 'Bien puede ser verdad' },
    ],
  },
  {
    title: 'Preguntarse algo',
    body: 'I wonder + palabra interrogativa + el orden de la afirmativa: I wonder who sent it, I wonder where she is. Es una pregunta indirecta, sin do ni inversión.',
    examples: [
      { en: 'I wonder who sent it.', es: 'Me pregunto quién lo mandó' },
      { en: 'That makes sense.', es: 'Tiene sentido' },
    ],
  },
];

export default guide;
