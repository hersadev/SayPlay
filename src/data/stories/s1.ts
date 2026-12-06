import { n, s, q, c, NARRATOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** El primer día */
const story: StoryContent = {
  cast: {
    narrator: NARRATOR,
    alex: ALEX,
    emma: { name: 'Emma, la recepcionista', avatar: '👩‍💼', voice: 'f' },
    teacher: { name: 'Mr Hughes, el profesor', avatar: '👨🏻‍🏫', voice: 'm' },
    kenji: { name: 'Kenji', avatar: '🧑🏻', voice: 'm' },
  },
  steps: [
    n('Monday , nine o’clock . Alex is late !', 'Lunes, las nueve. ¡Alex llega tarde!'),
    n('The English school=academia is near Oxford_Circus , and the class=clase starts=empieza at nine .', 'La academia de inglés está cerca de Oxford Circus, y la clase empieza a las nueve.'),
    s('emma', 'Good morning ! Can I help you ?', '¡Buenos días! ¿Te puedo ayudar?'),
    c(
      'Pregunta por tu clase',
      [L('Hello ! Where’s the A1 class=clase , please ?', '¡Hola! ¿Dónde está la clase de A1, por favor?'), 'emma', L('It’s in room seven , on the first floor .', 'Está en el aula siete, en el primer piso.')],
      [L('Excuse me , I’m late ! Where’s my class=clase ?', 'Perdona, ¡llego tarde! ¿Dónde está mi clase?'), 'emma', L('Room seven , first floor . Quick=rápido !', 'Aula siete, primer piso. ¡Rápido!')],
    ),
    q('¿Dónde es la clase?', 'En el aula siete, en el primer piso', 'En el aula once, en la planta baja', 'En la cafetería de la academia'),
    n('Alex goes_up=sube the stairs and opens=abre the door .', 'Alex sube la escalera y abre la puerta.'),
    s('teacher', 'Come in ! Are you a new student=alumno ?', '¡Pasa! ¿Eres un alumno nuevo?'),
    s('alex', 'Yes . Sorry I’m late ! I’m Alex .', 'Sí. ¡Perdón por llegar tarde! Soy Alex.'),
    s('teacher', 'Nice to meet you , Alex . I’m Mr_Hughes . Sit=siéntate next_to Kenji , please .', 'Encantado, Alex. Soy el señor Hughes. Siéntate al lado de Kenji, por favor.'),
    q('¿Cómo se llama el profesor?', 'Mr Hughes', 'Mr Patel', 'Kenji'),
    s('kenji', 'Hi=hola ! Where are you from ?', '¡Hola! ¿De dónde eres?'),
    c(
      'Contesta a Kenji',
      [L('I’m from Spain . And you ?', 'Soy de España. ¿Y tú?'), 'kenji', L('I’m from Japan=Japón . I’ve got a cousin in Madrid !', 'Soy de Japón. ¡Tengo un primo en Madrid!')],
      [L('I’m from Seville=Sevilla , in Spain .', 'Soy de Sevilla, en España.'), 'kenji', L('Seville=Sevilla ? Lucky=qué_suerte you ! It’s always sunny there=allí .', '¿Sevilla? ¡Qué suerte! Allí siempre hace sol.')],
    ),
    s('teacher', 'Right=bueno ! Alex , Kenji … quiet=silencio , please !', '¡Bueno! Alex, Kenji… ¡silencio, por favor!'),
    n('Alex and Kenji laugh=se_ríen . The first=primer day is a good day .', 'Alex y Kenji se ríen. El primer día es un buen día.'),
    q('¿Por qué pide perdón Alex al entrar?', 'Porque llega tarde', 'Porque no habla inglés', 'Porque se ha equivocado de aula'),
  ],
};

export default story;
