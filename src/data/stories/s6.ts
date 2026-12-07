import { n, s, q, c, NARRATOR, ALEX } from './kit';
import { L } from '../line';
import type { StoryContent } from '../../types';

/** El cuadro desaparecido */
const story: StoryContent = {
  cast: {
    narrator: NARRATOR,
    alex: ALEX,
    jones: { name: 'La señora Jones', avatar: '👩🏼‍💼', voice: 'f' },
    dev: { name: 'Dev, el vigilante', avatar: '💂🏽', voice: 'm' },
  },
  steps: [
    n('Monday morning . The museum is closed on Mondays , but Alex is at work early .', 'Lunes por la mañana. El museo cierra los lunes, pero Alex ya está trabajando.'),
    s('jones', 'Alex ! Come here , quick=rápido ! The Turner has been stolen !', '¡Alex! ¡Ven aquí, rápido! ¡Han robado el Turner!'),
    s('alex', 'What ? The painting that was in room=sala four ?', '¿Qué? ¿El cuadro que estaba en la sala cuatro?'),
    s('jones', 'Yes ! It’s worth=vale millions=millones !', '¡Sí! ¡Vale millones!'),
    q('¿Qué ha pasado en el museo?', 'Ha desaparecido un cuadro de Turner', 'Se ha ido la luz', 'Han cerrado el museo para siempre'),
    s('jones', 'Dev , the guard=vigilante , was here all night . Can you talk=hablar to him ?', 'Dev, el vigilante, estuvo aquí toda la noche. ¿Puedes hablar con él?'),
    c(
      '¿Qué le preguntas a Dev?',
      [L('What were you doing at midnight=medianoche ?', '¿Qué estabas haciendo a medianoche?'), 'dev', L('I was walking around=por the museum , as always=siempre .', 'Estaba haciendo la ronda por el museo, como siempre.')],
      [L('Did you see anything strange ?', '¿Viste algo raro?'), 'dev', L('Well … at two o’clock , I heard a noise in room four .', 'Pues… a las dos oí un ruido en la sala cuatro.')],
    ),
    s('dev', 'I told the police everything . I said I hadn’t seen anybody=a_nadie .', 'Se lo conté todo a la policía. Les dije que no había visto a nadie.'),
    q('¿Qué le dijo Dev a la policía?', 'Que no había visto a nadie', 'Que había visto a un ladrón', 'Que estaba durmiendo'),
    n('Alex goes to room four . On the wall=pared , there’s a small note=nota .', 'Alex va a la sala cuatro. En la pared hay una notita.'),
    n('The note says : the painting was taken=llevado away to be cleaned=limpiado . It will be back=de_vuelta on Tuesday .', 'La nota dice: el cuadro se ha llevado a limpiar. Volverá el martes.'),
    s('alex', 'Look at this ! The painting wasn’t stolen !', '¡Mire esto! ¡El cuadro no lo han robado!'),
    s('jones', 'Oh=ay no … I forgot=olvidé ! It was me . I asked them to clean=limpiar it last week .', 'Ay, no… ¡se me olvidó! Fui yo. Les pedí que lo limpiaran la semana pasada.'),
    q('¿Por qué no estaba el cuadro en la sala?', 'Se lo habían llevado a limpiar', 'Lo tenía Dev', 'Lo habían cambiado de sala'),
    c(
      '¿Qué le dices a la señora Jones?',
      [L('Shall I call the police ?', '¿Llamo a la policía?'), 'jones', L('Yes , please . Tell them it was a mistake=error . How embarrassing=qué_vergüenza !', 'Sí, por favor. Diles que fue un error. ¡Qué vergüenza!')],
      [L('Don’t worry . It happens=pasa to everyone=cualquiera .', 'No se preocupe. Le pasa a cualquiera.'), 'jones', L('You’re very kind=amable . Let’s have a cup of tea .', 'Eres muy amable. Vamos a tomar un té.')],
    ),
  ],
};

export default story;
