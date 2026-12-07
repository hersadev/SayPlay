import { n, s, q, c, NARRATOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** El apagón */
const story: StoryContent = {
  cast: {
    narrator: NARRATOR,
    alex: ALEX,
    ben: { name: 'Ben', avatar: '👨🏻‍🦱', voice: 'm' },
    okafor: { name: 'La señora Okafor', avatar: '👵🏿', voice: 'f' },
  },
  steps: [
    n('It was a cold=fría Friday night in November . Alex was cooking=cocinando pasta=pasta and Ben was watching a film .', 'Era una noche fría de viernes, en noviembre. Alex estaba cocinando pasta y Ben estaba viendo una peli.'),
    n('Suddenly , the lights went out . The whole=toda street was dark .', 'De repente, se fue la luz. Toda la calle estaba a oscuras.'),
    s('ben', 'Hey=eh ! I was watching the best part=parte of the film !', '¡Eh! ¡Estaba viendo la mejor parte de la peli!'),
    c(
      '¿Qué le dices a Ben?',
      [L('Don’t worry . Have you got a torch=linterna ?', 'Tranquilo. ¿Tienes una linterna?'), 'ben', L('Yes , I think it’s in the kitchen .', 'Sí, creo que está en la cocina.')],
      [L('Oh=oh no ! My pasta isn’t ready=lista !', '¡Oh, no! ¡Mi pasta no está lista!'), 'ben', L('Never_mind=no_importa . Let’s order=pedir a pizza=pizza … oh , we can’t .', 'Da igual. Pidamos una pizza… ah, no, que no podemos.')],
    ),
    q('¿Qué estaba haciendo Alex cuando se fue la luz?', 'Estaba cocinando pasta', 'Estaba viendo una peli', 'Estaba durmiendo'),
    n('While they were looking=buscando for candles=velas , somebody=alguien knocked=llamó at the door .', 'Mientras buscaban velas, alguien llamó a la puerta.'),
    s('okafor', 'Hello , dears=queridos ! I’m Mrs_Okafor from number six . Are you OK ?', '¡Hola, queridos! Soy la señora Okafor, del número seis. ¿Estáis bien?'),
    s('alex', 'Yes , thanks . We were looking for candles , but we hadn’t bought=comprado any .', 'Sí, gracias. Estábamos buscando velas, pero no habíamos comprado.'),
    s('okafor', 'I’ve got lots=muchas . And my cooker=cocina uses=usa gas=gas . Come and have dinner with me !', 'Yo tengo muchas. Y mi cocina es de gas. ¡Venid a cenar conmigo!'),
    q('¿Por qué no tenían velas Alex y Ben?', 'Porque no habían comprado', 'Porque se les habían gastado', 'Porque no les gustan'),
    n('In the end , they finished=terminaron the pasta at Mrs_Okafor’s=casa_de_la_señora_Okafor , by candlelight=a_la_luz_de_las_velas .', 'Al final, terminaron la pasta en casa de la señora Okafor, a la luz de las velas.'),
    n('They had lived in that street for a year , but they had never spoken=hablado to her before .', 'Llevaban un año viviendo en esa calle, pero nunca habían hablado con ella.'),
    s('okafor', 'So , what were you doing when the lights went out ?', 'Bueno, ¿qué estabais haciendo cuando se fue la luz?'),
    c(
      'Contesta a la señora Okafor',
      [L('I was cooking and Ben was watching a film .', 'Yo estaba cocinando y Ben estaba viendo una peli.'), 'okafor', L('Well , now you’re having dinner with your neighbour !', '¡Pues ahora estáis cenando con vuestra vecina!')],
      [L('Ben was crying=llorando because=porque his film stopped=se_cortó !', '¡Ben estaba llorando porque se le cortó la peli!'), 'ben', L('That’s not true=verdad ! Well … a little=un_poco .', '¡Eso no es verdad! Bueno… un poco.')],
    ),
    q('¿Cómo termina la noche?', 'Cenan con la vecina a la luz de las velas', 'Vuelve la luz y terminan la peli', 'Piden una pizza'),
  ],
};

export default story;
