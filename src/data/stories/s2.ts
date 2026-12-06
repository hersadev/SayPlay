import { n, s, q, c, NARRATOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** Perdido en la Northern */
const story: StoryContent = {
  cast: {
    narrator: NARRATOR,
    alex: ALEX,
    priya: { name: 'Priya', avatar: '👩🏽', voice: 'f' },
    man: { name: 'Un señor en el tren', avatar: '👨🏻‍🦳', voice: 'm' },
  },
  steps: [
    n('Saturday , ten o’clock . Alex has_got=tiene a plan : Camden_Market with Priya at eleven .', 'Sábado, las diez. Alex tiene un plan: el mercado de Camden con Priya a las once.'),
    n('At Leicester_Square , Alex takes=coge the Northern line . The train is full=lleno of people .', 'En Leicester Square, Alex coge la Northern. El tren va lleno de gente.'),
    s('priya', 'Hi ! I’m at the market=mercado . Where are you ?', '¡Hola! Estoy en el mercado. ¿Dónde estás?'),
    c(
      'Contesta a Priya',
      [L('I’m on the train . I’m not far !', 'Estoy en el tren. ¡No estoy lejos!'), 'priya', L('Great ! Get off at Camden_Town .', '¡Genial! Bájate en Camden Town.')],
      [L('I’m on the Northern line . Which stop is it ?', 'Voy en la Northern. ¿Qué parada es?'), 'priya', L('Camden_Town . It’s six stops=paradas from Leicester_Square .', 'Camden Town. Son seis paradas desde Leicester Square.')],
    ),
    n('Alex reads=lee a book on the train … and forgets=se_olvida_de the stops .', 'Alex lee un libro en el tren… y se olvida de las paradas.'),
    n('A voice=voz says=dice : the next station is Chalk_Farm .', 'Una voz dice: la próxima estación es Chalk Farm.'),
    q('¿Por qué se pasa Alex de parada?', 'Porque va leyendo un libro', 'Porque se queda dormido', 'Porque se equivoca de línea'),
    s('alex', 'Excuse me , is this Camden_Town ?', 'Perdone, ¿esto es Camden Town?'),
    s('man', 'No , Camden_Town was the last stop . Get off here and walk . It’s ten minutes on foot .', 'No, Camden Town era la parada anterior. Bájate aquí y ve andando. Son diez minutos a pie.'),
    q('¿Qué le aconseja el señor?', 'Bajarse y volver andando', 'Coger un autobús', 'Volver a Leicester Square'),
    n('Alex gets_off=se_baja and walks=camina to the market . It’s half past eleven .', 'Alex se baja y va andando al mercado. Son las once y media.'),
    s('priya', 'Finally=por_fin ! Were you lost=perdido ?', '¡Por fin! ¿Te has perdido?'),
    c(
      'Explícale a Priya qué ha pasado',
      [L('Sorry ! I missed=me_pasé_de my stop .', '¡Perdona! Me pasé de parada.'), 'priya', L('Ha=ja ! It’s OK=no_pasa_nada . Let’s get=tomar a coffee .', '¡Ja! No pasa nada. Vamos a tomar un café.')],
      [L('I was at Chalk_Farm ! The Tube is a maze=laberinto !', '¡Estaba en Chalk Farm! ¡El metro es un laberinto!'), 'priya', L('Welcome to London ! Do you fancy a coffee ?', '¡Bienvenido a Londres! ¿Te apetece un café?')],
    ),
    q('¿A qué hora llega Alex al mercado?', 'A las once y media', 'A las once en punto', 'A las diez'),
  ],
};

export default story;
