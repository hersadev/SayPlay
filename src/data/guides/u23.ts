import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Have something done: que te lo hagan',
    body: 'Cuando otro hace algo por ti (normalmente, pagando), have + cosa + participio: I had my hair cut, me corté el pelo en la peluquería. Si dices I cut my hair, te lo cortaste tú. Have se conjuga en cualquier tiempo (I’m having, I had, I’ll have) y get vale igual, algo más informal.',
    examples: [
      { en: 'I’m having my hair cut tomorrow.', es: 'Mañana me corto el pelo' },
      { en: 'We had the car repaired.', es: 'Nos arreglaron el coche' },
      { en: 'You should get your eyes tested.', es: 'Deberías graduarte la vista' },
    ],
  },
  {
    title: 'Reclamar en persona',
    body: 'Firme, pero con educación: I’d like to make a complaint, I’d like a refund, could I speak to the manager? Refund es reembolso; devolution, un falso amigo.',
    examples: [
      { en: 'I’d like a refund, please.', es: 'Quiero que me devuelvan el dinero' },
      { en: 'This charger is faulty.', es: 'Este cargador está defectuoso' },
    ],
  },
  {
    title: 'El registro formal por escrito',
    body: 'En un correo formal no hay contracciones (I am writing, no I’m writing), se empieza con Dear Sir or Madam si no sabes el nombre y se cierra con Yours faithfully; si lo sabes, Dear Ms Smith y Yours sincerely. Las fórmulas de siempre: I am writing to…, I would be grateful if you could…, I look forward to hearing from you, con -ing porque to es preposición.',
    examples: [
      { en: 'I am writing to complain about my order.', es: 'Le escribo para quejarme de mi pedido' },
      { en: 'I would be grateful if you could reply soon.', es: 'Le agradecería que me respondiera pronto' },
      { en: 'I look forward to receiving your reply.', es: 'Quedo a la espera de recibir su respuesta' },
    ],
  },
  {
    title: 'Educado, pero sin rendirse',
    body: 'La queja británica es educada y muy seria a la vez: this isn’t good enough, could you sort it out? Si no te hacen caso, I’d like to take this further.',
    examples: [
      { en: 'I’m sorry, but this isn’t good enough.', es: 'Lo siento, pero esto no es aceptable' },
      { en: 'Could you sort it out, please?', es: '¿Podría solucionarlo, por favor?' },
    ],
  },
];

export default guide;
