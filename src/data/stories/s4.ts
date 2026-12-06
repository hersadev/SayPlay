import { n, s, q, c, NARRATOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** La entrevista */
const story: StoryContent = {
  cast: {
    narrator: NARRATOR,
    alex: ALEX,
    priya: { name: 'Priya', avatar: '👩🏽', voice: 'f' },
    green: { name: 'Laura Green, la entrevistadora', avatar: '👩🏼‍💼', voice: 'f' },
  },
  steps: [
    n('Tuesday , eight o’clock . Alex has_got=tiene a job interview at ten .', 'Martes, las ocho. Alex tiene una entrevista de trabajo a las diez.'),
    s('priya', 'Are you nervous=nervioso ?', '¿Estás nervioso?'),
    s('alex', 'Yes ! I didn’t sleep=dormir very well .', '¡Sí! No dormí muy bien.'),
    s('priya', 'You should have a big breakfast . And don’t be late !', 'Deberías desayunar bien. ¡Y no llegues tarde!'),
    q('¿Qué le aconseja Priya?', 'Desayunar bien y no llegar tarde', 'Ponerse un traje', 'Llamar antes a la empresa'),
    n('At ten o’clock , Alex is in a small office near Bank station .', 'A las diez, Alex está en una pequeña oficina cerca de la estación de Bank.'),
    s('green', 'Good morning . I’m Laura_Green . Please , sit_down=siéntese .', 'Buenos días. Soy Laura Green. Siéntese, por favor.'),
    s('green', 'So=bueno , tell=hábleme me about=de yourself=usted . What do you do ?', 'Bueno, hábleme de usted. ¿A qué se dedica?'),
    c(
      'Preséntate',
      [L('I’m a waiter=camarero . I enjoy working with people .', 'Soy camarero. Me gusta trabajar con gente.'), 'green', L('Good . This job is in a busy café .', 'Bien. Este trabajo es en una cafetería con mucho movimiento.')],
      [L('I work in a hotel=hotel , but I want to change jobs .', 'Trabajo en un hotel, pero quiero cambiar de trabajo.'), 'green', L('I see=entiendo . This job is in a busy café .', 'Entiendo. Este trabajo es en una cafetería con mucho movimiento.')],
    ),
    s('green', 'Our customers=clientes are mostly=sobre_todo tourists=turistas . They often ask=piden for directions=indicaciones .', 'Nuestros clientes son sobre todo turistas. A menudo piden indicaciones.'),
    n('She speaks=habla very fast=deprisa , and Alex doesn’t understand .', 'Habla muy deprisa, y Alex no lo entiende.'),
    c(
      'Pide que te lo repita',
      [L('Sorry , could you say that again ?', 'Perdone, ¿podría repetirlo?'), 'green', L('Of course=claro . Our customers ask for directions . Are you good at that ?', 'Claro. Nuestros clientes piden indicaciones. ¿Se le da bien?')],
      [L('Could you speak more slowly , please ?', '¿Podría hablar más despacio, por favor?'), 'green', L('Sorry ! Tourists=turistas ask for directions . Can you help them ?', '¡Perdón! Los turistas piden indicaciones. ¿Puede ayudarles?')],
    ),
    s('alex', 'Yes ! Go straight on , turn left at the lights … I know=conozco London very well .', '¡Sí! Siga todo recto, gire a la izquierda en el semáforo… Conozco Londres muy bien.'),
    q('¿Qué piden a menudo los clientes de la cafetería?', 'Indicaciones', 'Té con leche', 'La contraseña del wifi'),
    s('green', 'Great ! Would you like to start on Monday ?', '¡Genial! ¿Le gustaría empezar el lunes?'),
    c(
      'Contesta',
      [L('I’d love to ! Thank you very much !', '¡Me encantaría! ¡Muchas gracias!'), 'green', L('See you on Monday , then=entonces . Don’t be late !', 'Hasta el lunes, entonces. ¡No llegue tarde!')],
      [L('That sounds great ! I won’t be late .', '¡Suena genial! No llegaré tarde.'), 'green', L('Ha ! I hope=espero not . See you on Monday !', '¡Ja! Eso espero. ¡Hasta el lunes!')],
    ),
    n('In the street , Alex calls=llama Priya .', 'En la calle, Alex llama a Priya.'),
    s('alex', 'Priya ! I’ve got the job !', '¡Priya! ¡Me han dado el trabajo!'),
    q('¿Cuándo empieza Alex a trabajar?', 'El lunes', 'Mañana', 'La semana que viene'),
  ],
};

export default story;
