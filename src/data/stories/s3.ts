import { n, s, q, c, NARRATOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** La barbacoa del domingo */
const story: StoryContent = {
  cast: {
    narrator: NARRATOR,
    alex: ALEX,
    ravi: { name: 'Ravi', avatar: '👨🏽', voice: 'm' },
    anita: { name: 'Anita, la madre de Ravi', avatar: '👩🏽‍🦱', voice: 'f' },
  },
  steps: [
    n('Sunday , one o’clock . Alex arrives=llega at Ravi’s house with a cake .', 'Domingo, la una. Alex llega a casa de Ravi con una tarta.'),
    s('ravi', 'Hi ! Come in ! Everyone=todos is in the garden .', '¡Hola! ¡Pasa! Están todos en el jardín.'),
    s('anita', 'Hello , Alex ! I’m Anita , Ravi’s mum . What a lovely cake !', '¡Hola, Alex! Soy Anita, la madre de Ravi. ¡Qué tarta tan bonita!'),
    c(
      'Contesta a Anita',
      [L('Nice to meet you ! It’s a chocolate=chocolate cake .', '¡Encantado! Es una tarta de chocolate.'), 'anita', L('My favourite=favorita ! Thank you .', '¡Mi favorita! Gracias.')],
      [L('Thank you ! It’s my grandmother’s=de_mi_abuela recipe=receta .', '¡Gracias! Es la receta de mi abuela.'), 'anita', L('How lovely ! Would you like a drink ?', '¡Qué bonito! ¿Quieres algo de beber?')],
    ),
    n('Ravi is cooking sausages=salchichas and burgers=hamburguesas on the barbecue .', 'Ravi está haciendo salchichas y hamburguesas en la barbacoa.'),
    s('ravi', 'The weather is great today ! It’s going to be a perfect=perfecto day .', '¡Hoy hace un tiempo genial! Va a ser un día perfecto.'),
    q('¿Qué cocina Ravi?', 'Salchichas y hamburguesas', 'Pescado con patatas fritas', 'Una tarta de chocolate'),
    n('Alex looks at the sky=cielo . There are big=grandes , black=negras clouds .', 'Alex mira el cielo. Hay unas nubes grandes y negras.'),
    c(
      '¿Qué le dices a Ravi?',
      [L('Look at those clouds ! It’s going to rain .', '¡Mira esas nubes! Va a llover.'), 'ravi', L('No , it won’t ! It’s summer !', '¡Que no! ¡Es verano!')],
      [L('Hmm=mmm … Have you got an umbrella=paraguas ?', 'Mmm… ¿Tienes un paraguas?'), 'ravi', L('An umbrella ? It’s summer , Alex !', '¿Un paraguas? ¡Es verano, Alex!')],
    ),
    n('Five minutes later , it starts=empieza to rain . It rains a lot !', 'Cinco minutos después empieza a llover. ¡Y llueve mucho!'),
    s('anita', 'Quick=rápido ! Everyone=todos inside=adentro !', '¡Rápido! ¡Todos adentro!'),
    n('Everyone=todos eats=come in the kitchen . The sausages are wet , but they’re delicious=riquísimas .', 'Todos comen en la cocina. Las salchichas están mojadas, pero riquísimas.'),
    q('¿Dónde comen al final?', 'En la cocina', 'En el jardín', 'En un restaurante'),
    s('ravi', 'OK=vale , you were right=tenías_razón . Next time , I’ll listen=haré_caso to you .', 'Vale, tenías razón. La próxima vez te haré caso.'),
    s('alex', 'Don’t worry . Shall we have some cake ?', 'No te preocupes. ¿Tomamos tarta?'),
    q('¿Quién tenía razón con el tiempo?', 'Alex', 'Ravi', 'Anita'),
  ],
};

export default story;
