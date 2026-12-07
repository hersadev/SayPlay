import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u15: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u15-ifrains', 'If it rains , we’ll stay at home .', 'Si llueve, nos quedaremos en casa', 'Primer condicional: if + presente, will + verbo. Para algo posible. Nunca «if it will rain».'),
    P('u15-hurry', 'If you hurry , you’ll {catch|caught|catching} the train .', 'Si te das prisa, cogerás el tren', 'Catch, coger un tren o un autobús a tiempo; también atrapar. Hurry, darse prisa.'),
    P('u15-late', 'I’ll call you if I’m late .', 'Te llamo si llego tarde', 'El if puede ir al final, y entonces sin coma. Be late, llegar tarde.'),
    P('u15-job', 'What will you do if you don’t get the job ?', '¿Qué harás si no te dan el trabajo?', 'Get the job, conseguir el trabajo. Detrás de if va el presente, aunque hable del futuro.'),
    P('u15-unless', 'We’ll go {unless|except|without} it rains .', 'Iremos a menos que llueva', 'Unless es «a menos que», «si no»: unless it rains = if it doesn’t rain.'),
    P('u15-urgent', 'Don’t call me unless it’s urgent .', 'No me llames si no es urgente', 'Unless va con el verbo en afirmativa: unless it’s urgent, nunca «unless it isn’t».'),
    P('u15-assoon', 'I’ll text you as soon as I arrive .', 'Te escribo en cuanto llegue', 'As soon as, en cuanto. Como con if y when, detrás va el presente: as soon as I arrive.'),
    P('u15-when', 'When I finish , I’ll help you .', 'Cuando termine, te ayudo', 'When + presente para el futuro: «cuando termine» es when I finish, nunca «when I will finish».'),
    P('u15-lottery', 'If I won the lottery , I’d travel the world .', 'Si me tocara la lotería, viajaría por el mundo', 'Segundo condicional: if + pasado, would + verbo. Para algo improbable o imaginario. I’d es I would.'),
    P('u15-wouldyou', 'What would you do ?', '¿Qué harías tú?', 'Would + verbo es nuestro condicional: harías, irías, dirías. Igual para todas las personas.'),
    P('u15-ifiwere', 'If I {were|am|be} you , I’d take the job .', 'Yo que tú, aceptaría el trabajo', 'If I were you es el consejo de siempre: «yo que tú». Detrás de if se usa were también con I.'),
    P('u15-time', 'If I had more time , I’d learn the guitar .', 'Si tuviera más tiempo, aprendería a tocar la guitarra', 'Had aquí no es pasado: es lo que no tengo ahora. Learn the guitar, aprender a tocar la guitarra.'),
    P('u15-sea', 'I’d love to live by the sea .', 'Me encantaría vivir junto al mar', 'I’d love to + verbo, me encantaría. By the sea, junto al mar, en la costa.'),
    P('u15-anywhere', 'If you could live anywhere , where would you live ?', 'Si pudieras vivir en cualquier sitio, ¿dónde vivirías?', 'Could es el pasado de can: si pudieras. Anywhere, en cualquier sitio.'),
    P('u15-wouldnt', 'I wouldn’t do that .', 'Yo no haría eso', 'Wouldn’t es would not. Sirve para aconsejar sin mandar.'),
    P('u15-amazing', 'It would be amazing !', '¡Sería increíble!', 'It would be + adjetivo para imaginar cómo sería algo. Al hablar, it’d be.'),
    P('u15-depends', 'It depends on the weather .', 'Depende del tiempo', 'Depend on, nunca «depend of»: es un error muy típico. It depends, a secas, es «depende».'),
    P('u15-incase', 'Take an umbrella just in case .', 'Llévate un paraguas por si acaso', 'Just in case, por si acaso. En Londres, el paraguas va siempre por si acaso.'),
    P('u15-letmeknow', 'Let me know if you need anything .', 'Avísame si necesitas algo', 'Let me know, avísame, dime algo. Una frase amable para ofrecer ayuda.'),
    P('u15-otherwise', 'Hurry up , otherwise we’ll miss the train .', 'Date prisa, que si no perdemos el tren', 'Otherwise, si no, de lo contrario. Miss the train, perder el tren.'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u15-w-lottery', '[lot]tery', 'lotería', 'n.', 'Win the lottery, ganar la lotería. Un décimo o un boleto es a lottery ticket.'),
    W('u15-w-rich', 'rich', 'rico', 'adj.', 'Rico de dinero. Una comida rica es delicious o tasty.'),
    W('u15-w-poor', 'poor', 'pobre', 'adj.', 'Poor thing!, ¡pobrecito! Suena [pɔː] en el sur de Inglaterra.'),
    W('u15-w-save', 'save', 'ahorrar; salvar', 'v.', 'Save money, ahorrar dinero. Save a file, guardar un archivo.'),
    W('u15-w-spend', 'spend', 'gastar; pasar (el tiempo)', 'v.', 'Irregular: spend – spent – spent. Spend a week in Rome, pasar una semana en Roma.'),
    W('u15-w-afford', 'af[ford]', 'permitirse (pagar algo)', 'v.', 'Casi siempre con can: I can’t afford it, no me lo puedo permitir.'),
    W('u15-w-borrow', '[bor]row', 'pedir prestado', 'v.', 'Borrow es tomar prestado; lend, prestar. Can I borrow your pen?, ¿me dejas el boli?'),
    W('u15-w-lend', 'lend', 'prestar', 'v.', 'Irregular: lend – lent – lent. Can you lend me a pen?, ¿me prestas un boli?'),
    W('u15-w-owe', 'owe', 'deber (dinero)', 'v.', 'Suena como la o de go: [əʊ]. I owe you ten pounds, te debo diez libras.'),
    W('u15-w-debt', 'debt', 'deuda', 'n.', 'La b no suena: [det]. Be in debt, estar endeudado.'),
    W('u15-w-countryside', '[coun]tryside', 'el campo (fuera de la ciudad)', 'n.', 'Live in the countryside, vivir en el campo. Un campo de cultivo es a field.'),
    W('u15-w-hill', 'hill', 'colina', 'n.', 'Hampstead Heath tiene una con las mejores vistas de Londres: Parliament Hill.'),
    W('u15-w-lake', 'lake', 'lago', 'n.', 'The Lake District, en el noroeste de Inglaterra, es la tierra de los lagos.'),
    W('u15-w-river', '[ri]ver', 'río', 'n.', 'Se nombra con the: the Thames, el Támesis, que suena [temz].'),
    W('u15-w-forest', '[fo]rest', 'bosque', 'n.', 'Un bosque más pequeño es a wood o the woods.'),
    W('u15-w-field', 'field', 'prado; campo (de cultivo)', 'n.', 'También un campo de deporte: a football field, aunque en británico se dice más a pitch.'),
    W('u15-w-coast', 'coast', 'costa', 'n.', 'On the coast, en la costa. La oa suena como la o de go.'),
    W('u15-w-island', '[is]land', 'isla', 'n.', 'La s no suena: [ˈaɪlənd]. Gran Bretaña es una isla.'),
    W('u15-w-mountain', '[moun]tain', 'montaña', 'n.', 'La segunda sílaba casi no suena: [ˈmaʊntən]. En Escocia hay muchas.'),
    W('u15-w-path', 'path', 'sendero, camino', 'n.', 'Con la a larga del británico y la th de think: [pɑːθ].'),
  ],
  oral: {
    'u15-letmeknow': { en: 'Lemme know if you need anything .', note: 'Let me se funde en «lemme» al hablar deprisa. Se oye mucho y alguna vez se ve en mensajes, pero nunca en un correo.' },
  },
  respond: {
    'u15-l1': [
      { context: 'Tu amigo pregunta qué haréis el sábado. Dan lluvia.', npc: L('What shall we do on Saturday ?', '¿Qué hacemos el sábado?'), answer: 'u15-ifrains', wrong: ['u15-job', 'u15-hurry'] },
      { context: 'El tren sale en cinco minutos y la estación está cerca.', npc: L('The train leaves in five minutes !', '¡El tren sale en cinco minutos!'), answer: 'u15-hurry', wrong: ['u15-late', 'u15-ifrains'] },
      { context: 'Has quedado con tu madre y quizá llegues tarde.', npc: L('See you at seven !', '¡Nos vemos a las siete!'), answer: 'u15-late', wrong: ['u15-job', 'u15-hurry'] },
      { context: 'Tu amiga tiene mañana una entrevista de trabajo.', npc: L('My interview is tomorrow .', 'Mi entrevista es mañana.'), answer: 'u15-job', wrong: ['u15-ifrains', 'u15-late'] },
    ],
    'u15-l2': [
      { context: 'Tu amigo pregunta si vais a la playa. Iréis salvo que llueva.', npc: L('Are we going to the beach tomorrow ?', '¿Vamos mañana a la playa?'), answer: 'u15-unless', wrong: ['u15-when', 'u15-urgent'] },
      { context: 'Esta noche no quieres que te molesten.', npc: L('Can I call you tonight ?', '¿Te puedo llamar esta noche?'), answer: 'u15-urgent', wrong: ['u15-assoon', 'u15-unless'] },
      { context: 'Te vas de viaje y tu madre está preocupada.', npc: L('Text me when you get there !', '¡Escríbeme cuando llegues!'), answer: 'u15-assoon', wrong: ['u15-urgent', 'u15-when'] },
      { context: 'Tu compañero necesita ayuda, pero tú aún no has terminado lo tuyo.', npc: L('Can you help me with this ?', '¿Me ayudas con esto?'), answer: 'u15-when', wrong: ['u15-unless', 'u15-urgent'] },
    ],
    'u15-l3': [
      { context: 'Te preguntan qué harías con mucho dinero. Sueñas con viajar.', npc: L('What would you do with a million pounds ?', '¿Qué harías con un millón de libras?'), answer: 'u15-lottery', wrong: ['u15-ifiwere', 'u15-time'] },
      { context: 'Tu amigo te cuenta su dilema y quieres saber qué haría él en tu lugar.', npc: L('I don’t know what to do .', 'No sé qué hacer.'), answer: L('What would you do in my place ?', '¿Qué harías tú en mi lugar?'), phrase: 'u15-wouldyou', wrong: ['u15-lottery', 'u15-time'] },
      { context: 'A tu amiga le han ofrecido un trabajo muy bueno y duda.', npc: L('Should I take the job ?', '¿Acepto el trabajo?'), answer: 'u15-ifiwere', wrong: ['u15-time', 'u15-wouldyou'] },
      { context: 'Siempre has querido tocar la guitarra, pero no tienes tiempo.', npc: L('Do you play an instrument ?', '¿Tocas algún instrumento?'), answer: L('No , but if I had more time , I’d learn the guitar .', 'No, pero si tuviera más tiempo, aprendería a tocar la guitarra.'), phrase: 'u15-time', wrong: ['u15-ifiwere', 'u15-lottery'] },
    ],
    'u15-l4': [
      { context: 'Te preguntan dónde te gustaría vivir. Te encanta la costa.', npc: L('Where would you like to live ?', '¿Dónde te gustaría vivir?'), answer: 'u15-sea', wrong: ['u15-wouldnt', 'u15-anywhere'] },
      { context: 'Quieres saber dónde viviría tu amiga si pudiera elegir cualquier sitio.', npc: L('I love travelling .', 'Me encanta viajar.'), answer: 'u15-anywhere', wrong: ['u15-sea', 'u15-amazing'] },
      { context: 'Tu amigo quiere dejar el trabajo para hacerse youtuber. No lo ves claro.', npc: L('I’m going to quit my job tomorrow !', '¡Mañana dejo el trabajo!'), answer: 'u15-wouldnt', wrong: ['u15-amazing', 'u15-sea'] },
      { context: 'Te proponen un viaje a Islandia para ver auroras boreales.', npc: L('Imagine seeing the Northern Lights !', '¡Imagínate ver la aurora boreal!'), answer: 'u15-amazing', wrong: ['u15-wouldnt', 'u15-anywhere'] },
    ],
    'u15-l5': [
      { context: 'No sabes si iréis al parque o al museo: según haga.', npc: L('Are we going to the park or the museum ?', '¿Vamos al parque o al museo?'), answer: 'u15-depends', wrong: ['u15-incase', 'u15-otherwise'] },
      { context: 'Tu amiga sale y el cielo está gris.', npc: L('It isn’t raining now .', 'Ahora no llueve.'), answer: 'u15-incase', wrong: ['u15-letmeknow', 'u15-depends'] },
      { context: 'Tu vecino está enfermo y quieres ofrecerle ayuda.', npc: L('I’ve got the flu .', 'Tengo gripe.'), answer: 'u15-letmeknow', wrong: ['u15-otherwise', 'u15-incase'] },
      { context: 'Tu amigo va muy despacio y el tren sale enseguida.', npc: L('Wait , I need to buy some water .', 'Espera, tengo que comprar agua.'), answer: 'u15-otherwise', wrong: ['u15-depends', 'u15-letmeknow'] },
    ],
  },
  turns: {
    'u15-c': [
      { npc: L('Look at those clouds . Do you think it’ll rain ?', 'Mira esas nubes. ¿Crees que lloverá?') },
      { me: { answer: L('Maybe . If it rains , we’ll go to a café .', 'Puede. Si llueve, iremos a un café.'), wrong: ['u15-wouldnt', 'u15-ifiwere'], phrase: 'u15-ifrains', hint: 'Si llueve, iréis a un café.' } },
      { npc: L('Good idea . By the way , I’ve bought a lottery ticket !', 'Buena idea. Por cierto, ¡he comprado un boleto de lotería!') },
      { me: { answer: L('What would you do if you won ?', '¿Qué harías si te tocara?'), wrong: ['u15-incase', 'u15-assoon'], phrase: 'u15-wouldyou', hint: 'Pregúntale qué haría si le tocara.' } },
      { npc: L('I’d buy a big house in the countryside . And you ?', 'Me compraría una casa grande en el campo. ¿Y tú?') },
      { me: { answer: 'u15-lottery', wrong: ['u15-urgent', 'u15-late'], hint: 'Tú viajarías por el mundo.' } },
      { npc: L('Nice ! Oh , I think it’s starting to rain …', '¡Qué bien! Uy, creo que empieza a llover…') },
      { me: { answer: L('Don’t worry . I’ve got an umbrella , just in case .', 'Tranquilo. Llevo un paraguas, por si acaso.'), wrong: ['u15-lottery', 'u15-when'], phrase: 'u15-incase', hint: 'Llevas paraguas por si acaso.' } },
    ],
  },
};

export default text;
