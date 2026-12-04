import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u1.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u1: Unit = {
  id: 'u1',
  line: 'Victoria',
  title: 'Hola',
  titleEn: 'Hello!',
  description: 'Saluda, di cómo te llamas y de dónde eres.',
  color: '#0098D4',
  level: 'A1',
  can: ['Saludar y despedirme', 'Decir mi nombre y preguntar el de otros', 'Decir de dónde soy', 'Usar am, is y are'],
  phrases: [],
  lessons: [
    { id: 'u1-l1', title: 'Saludar', kind: 'learn', phrases: ['u1-hello', 'u1-goodmorning', 'u1-goodafternoon', 'u1-goodevening'] },
    { id: 'u1-l2', title: '¿Qué tal?', kind: 'learn', phrases: ['u1-howareyou', 'u1-fine', 'u1-andyou', 'u1-notbad'] },
    { id: 'u1-v1', title: 'Personas y momentos del día', kind: 'vocab', phrases: ['u1-w-man', 'u1-w-woman', 'u1-w-friend', 'u1-w-boy', 'u1-w-girl', 'u1-w-name', 'u1-w-morning', 'u1-w-afternoon', 'u1-w-evening', 'u1-w-night'] },
    { id: 'u1-l3', title: 'Me llamo…', kind: 'learn', phrases: ['u1-whatsyourname', 'u1-myname', 'u1-imtom', 'u1-nicetomeet'] },
    { id: 'u1-l4', title: '¿De dónde eres?', kind: 'learn', phrases: ['u1-wherefrom', 'u1-fromspain', 'u1-shesfrom', 'u1-isheenglish'], ear: ['ship-sheep'] },
    { id: 'u1-l5', title: 'Gracias y adiós', kind: 'learn', phrases: ['u1-thankyou', 'u1-welcome', 'u1-goodbye', 'u1-seeyou'] },
    { id: 'u1-v2', title: 'Palabras de cortesía', kind: 'vocab', phrases: ['u1-w-yes', 'u1-w-no', 'u1-w-please', 'u1-w-sorry', 'u1-w-okay', 'u1-w-maybe', 'u1-w-cheers', 'u1-w-excuseme', 'u1-w-pardon', 'u1-w-ofcourse'] },
    {
      id: 'u1-c',
      title: 'En la recepción',
      kind: 'conversation',
      conversation: {
        scene: 'Primer día en una academia de inglés de Londres. Son las nueve de la mañana y en la recepción te atiende Emma.',
        partner: { name: 'Emma', avatar: '👩‍💼', voice: 'f' },
        turns: [],
      },
    },
  ],
};
