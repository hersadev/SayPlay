import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u16: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u16-turnoff', 'Can you turn off the light ?', '¿Puedes apagar la luz?', 'Turn off, apagar; turn on, encender. Con un nombre, la partícula va antes o después: turn the light off.'),
    P('u16-tidyup', 'I need to tidy up my room .', 'Tengo que ordenar mi cuarto', 'Tidy up, ordenar, recoger. Up indica muchas veces que algo se hace del todo.'),
    P('u16-putaway', 'Put your clothes away , please .', 'Guarda tu ropa, por favor', 'Put away, guardar en su sitio. Clothes, ropa, va siempre en plural.'),
    P('u16-throwaway', 'Don’t throw it {away|of|for} !', '¡No lo tires!', 'Throw away, tirar a la basura. Con un pronombre, la partícula va detrás: throw it away, nunca «throw away it».'),
    P('u16-geton', 'I get on well with my sister .', 'Me llevo bien con mi hermana', 'Get on with someone, llevarse bien con alguien. Get on well, llevarse muy bien.'),
    P('u16-lookafter', 'She looks after her grandmother .', 'Cuida de su abuela (ella)', 'Look after, cuidar. Con he y she, la -s va en el verbo: looks after.'),
    P('u16-grewup', 'I {grew|growed|grow} up in Madrid .', 'Me crié en Madrid', 'Grow up, criarse, crecer. Irregular: grow – grew – grown.'),
    P('u16-takeafter', 'He takes after his dad .', 'Ha salido a su padre', 'Take after, parecerse a un familiar, en el carácter o en el físico. Dad, papá.'),
    P('u16-callback', 'Can I call you back later ?', '¿Te llamo luego?', 'Call back, devolver la llamada. Muy útil cuando te pillan ocupado.'),
    P('u16-putoff', 'Let’s put off the meeting until Friday .', 'Aplacemos la reunión hasta el viernes', 'Put off, aplazar, dejar para más tarde. Until, hasta (en el tiempo).'),
    P('u16-calledoff', 'The match has been called off .', 'Han suspendido el partido', 'Call off, suspender, cancelar. Has been called off es una pasiva: lo han suspendido.'),
    P('u16-turnup', 'He didn’t {turn|turned|turns} up .', 'No se presentó', 'Turn up, aparecer, presentarse a una cita. También subir el volumen: turn up the music.'),
    P('u16-brokedown', 'My car broke down on the motorway .', 'Se me estropeó el coche en la autopista', 'Break down, averiarse. Motorway, autopista, en británico.'),
    P('u16-runout', 'We’ve run out of milk .', 'Se nos ha acabado la leche', 'Run out of, quedarse sin algo. Run – ran – run.'),
    P('u16-workout', 'I can’t work out the answer .', 'No consigo sacar la respuesta', 'Work out, resolver, entender, calcular. También hacer ejercicio: I work out at the gym.'),
    P('u16-giveup', 'Don’t give up !', '¡No te rindas!', 'Give up, rendirse, dejarlo. También dejar un hábito: give up smoking.'),
    P('u16-pickup', 'I’ll pick you up at eight .', 'Te recojo a las ocho', 'Pick up, recoger a alguien (en coche) o coger algo del suelo. El pronombre va en medio: pick you up.'),
    P('u16-goingout', 'Are you going out tonight ?', '¿Sales esta noche?', 'Go out, salir (de fiesta, a tomar algo). Con are y -ing, un plan para esta noche.'),
    P('u16-dropoff', 'Can you drop me off at the station ?', '¿Me dejas en la estación?', 'Drop off, dejar a alguien en un sitio (en coche). Lo contrario de pick up.'),
    P('u16-checkin', 'We have to check in by ten .', 'Tenemos que registrarnos antes de las diez', 'Check in, registrarse en un hotel o facturar en el aeropuerto. Check out, dejar el hotel. By ten, como muy tarde a las diez.'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u16-w-washup', 'wash [up]', 'fregar los platos', 'phr. v.', 'En británico, wash up es fregar; en americano, do the dishes. Quien friega, the washer-up.'),
    W('u16-w-hoover', '[hoo]ver', 'pasar la aspiradora', 'v.', 'Viene de la marca Hoover. Hoover the stairs, pasar la aspiradora por la escalera.'),
    W('u16-w-iron', 'iron', 'planchar; plancha', 'v.', 'La tónica va en la i y la r no suena: [ˈaɪən]. También es el hierro.'),
    W('u16-w-dust', 'dust', 'quitar el polvo; polvo', 'v.', 'Dust the shelves, quitar el polvo de las estanterías.'),
    W('u16-w-laundry', '[laun]dry', 'colada, ropa sucia', 'n.', 'Do the laundry, poner la lavadora. Incontable: some laundry.'),
    W('u16-w-bin', 'bin', 'cubo de la basura', 'n.', 'Take the bins out, sacar la basura. En americano, trash can.'),
    W('u16-w-rubbish', '[rub]bish', 'basura', 'n.', 'También es «tonterías»: That’s rubbish!, ¡eso es una tontería!'),
    W('u16-w-washingmachine', '[wash]ing machine', 'lavadora', 'n.', 'La ch de machine suena sh: [məˈʃiːn].'),
    W('u16-w-dishwasher', '[dish]washer', 'lavavajillas', 'n.', 'Load the dishwasher, poner el lavavajillas.'),
    W('u16-w-chores', 'chores', 'tareas de la casa', 'n.', 'Casi siempre en plural: household chores. Share the chores, repartirse las tareas.'),
    W('u16-w-setoff', 'set [off]', 'salir (de viaje), ponerse en camino', 'phr. v.', 'Irregular: set – set – set. We set off at six, salimos a las seis.'),
    W('u16-w-comeback', 'come [back]', 'volver', 'phr. v.', 'Volver al sitio donde estás. Volver a otro sitio es go back.'),
    W('u16-w-findout', 'find [out]', 'averiguar, enterarse', 'phr. v.', 'Find out the truth, descubrir la verdad. Find – found – found.'),
    W('u16-w-fillin', 'fill [in]', 'rellenar (un impreso)', 'phr. v.', 'Fill in this form, rellene este impreso. En americano, fill out.'),
    W('u16-w-lookup', 'look [up]', 'buscar (en un diccionario o en internet)', 'phr. v.', 'Look it up, búscalo. Buscar algo perdido es look for.'),
    W('u16-w-sitdown', 'sit [down]', 'sentarse', 'phr. v.', 'Irregular: sit – sat – sat. Please, sit down, siéntese, por favor.'),
    W('u16-w-tryon', 'try [on]', 'probarse (ropa)', 'phr. v.', 'Can I try it on?, ¿me lo puedo probar? El probador es the changing room.'),
    W('u16-w-hangout', 'hang [out]', 'pasar el rato', 'phr. v.', 'Informal: hang out with friends, quedar con los amigos sin un plan concreto.'),
    W('u16-w-slowdown', 'slow [down]', 'ir más despacio', 'phr. v.', 'Slow down!, ¡más despacio! Lo contrario es speed up.'),
    W('u16-w-cheerup', 'cheer [up]', 'animar(se)', 'phr. v.', 'Cheer up!, ¡anímate! Cheer someone up, animar a alguien.'),
  ],
  oral: {
    'u16-geton': { en: 'I ge’ on well with my sister .', note: 'En Londres la t entre vocales se traga: get on suena «ge’ on», con un corte en la garganta. Como water, que suena «wa’er».' },
  },
  respond: {
    'u16-l1': [
      { context: 'Te vas a dormir y tu compañero de cuarto sigue con la luz encendida.', npc: L('I’m reading .', 'Estoy leyendo.'), answer: 'u16-turnoff', wrong: ['u16-tidyup', 'u16-putaway'] },
      { context: 'Tu madre viene de visita y tu cuarto está hecho un desastre.', npc: L('What are you doing this afternoon ?', '¿Qué haces esta tarde?'), answer: 'u16-tidyup', wrong: ['u16-throwaway', 'u16-turnoff'] },
      { context: 'Tu hijo ha dejado la ropa tirada por el salón.', npc: L('What , Mum ?', '¿Qué pasa, mamá?'), answer: 'u16-putaway', wrong: ['u16-turnoff', 'u16-throwaway'] },
      { context: 'Tu compañero va a tirar tu revista favorita a la basura.', npc: L('Is this old magazine rubbish ?', '¿Esta revista vieja es para tirar?'), answer: 'u16-throwaway', wrong: ['u16-tidyup', 'u16-putaway'] },
    ],
    'u16-l2': [
      { context: 'Te preguntan por tu hermana. Os lleváis genial.', npc: L('Are you close to your sister ?', '¿Tienes buena relación con tu hermana?'), answer: 'u16-geton', wrong: ['u16-grewup', 'u16-takeafter'] },
      { context: 'Tu amiga se ocupa de su abuela, que está mayor.', npc: L('Why doesn’t Sara go out much ?', '¿Por qué Sara sale tan poco?'), answer: 'u16-lookafter', wrong: ['u16-geton', 'u16-takeafter'] },
      { context: 'Vives en Londres, pero pasaste tu infancia en Madrid.', npc: L('Are you from London ?', '¿Eres de Londres?'), answer: 'u16-grewup', wrong: ['u16-lookafter', 'u16-geton'] },
      { context: 'El hijo de tu amiga es igual que su padre.', npc: L('Jack is so funny , like his father !', '¡Jack es muy gracioso, como su padre!'), answer: 'u16-takeafter', wrong: ['u16-grewup', 'u16-lookafter'] },
    ],
    'u16-l3': [
      { context: 'Te llama tu amigo justo cuando entras en una reunión.', npc: L('Hi ! Have you got a minute ?', '¡Hola! ¿Tienes un minuto?'), answer: 'u16-callback', wrong: ['u16-calledoff', 'u16-putoff'] },
      { context: 'El jueves no te da tiempo a preparar la reunión.', npc: L('Are you ready for the meeting on Thursday ?', '¿Lo tienes listo para la reunión del jueves?'), answer: 'u16-putoff', wrong: ['u16-turnup', 'u16-callback'] },
      { context: 'Por la tormenta, el partido de esta tarde ya no se juega.', npc: L('What time does the match start ?', '¿A qué hora empieza el partido?'), answer: 'u16-calledoff', wrong: ['u16-putoff', 'u16-turnup'] },
      { context: 'Ayer quedaste con Tom y no apareció.', npc: L('How was your date with Tom ?', '¿Qué tal tu cita con Tom?'), answer: 'u16-turnup', wrong: ['u16-callback', 'u16-calledoff'] },
    ],
    'u16-l4': [
      { context: 'Llegas tardísimo a la boda: el coche te dejó tirado.', npc: L('Why are you so late ?', '¿Por qué llegas tan tarde?'), answer: 'u16-brokedown', wrong: ['u16-runout', 'u16-giveup'] },
      { context: 'Tu compañera quiere un café con leche, pero no queda leche.', npc: L('Can I have some milk in my coffee ?', '¿Me pones leche en el café?'), answer: 'u16-runout', wrong: ['u16-workout', 'u16-brokedown'] },
      { context: 'Llevas media hora con un problema de matemáticas.', npc: L('Have you finished your homework ?', '¿Has terminado los deberes?'), answer: 'u16-workout', wrong: ['u16-runout', 'u16-giveup'] },
      { context: 'Tu amigo quiere dejar de estudiar inglés porque le cuesta.', npc: L('English is too difficult . I want to stop .', 'El inglés es demasiado difícil. Quiero dejarlo.'), answer: 'u16-giveup', wrong: ['u16-brokedown', 'u16-workout'] },
    ],
    'u16-l5': [
      { context: 'Vas a llevar a tu amiga al concierto en coche.', npc: L('How are we getting to the concert ?', '¿Cómo vamos al concierto?'), answer: 'u16-pickup', wrong: ['u16-dropoff', 'u16-checkin'] },
      { context: 'Es viernes y quieres saber si tu compañero de piso tiene plan.', npc: L('Hey , it’s Friday !', '¡Eh, que es viernes!'), answer: 'u16-goingout', wrong: ['u16-pickup', 'u16-checkin'] },
      { context: 'Tu amigo va en coche hacia el centro y tú tienes que coger un tren.', npc: L('I’m driving into town .', 'Voy en coche al centro.'), answer: 'u16-dropoff', wrong: ['u16-goingout', 'u16-pickup'] },
      { context: 'Tu amiga quiere quedarse en la playa, pero el hotel cierra la recepción a las diez.', npc: L('Let’s stay at the beach until eleven !', '¡Quedémonos en la playa hasta las once!'), answer: 'u16-checkin', wrong: ['u16-dropoff', 'u16-goingout'] },
    ],
  },
  turns: {
    'u16-c': [
      { npc: L('My parents are coming at six and the flat is a mess !', 'Mis padres vienen a las seis ¡y el piso está hecho un desastre!') },
      { me: { answer: L('Don’t worry . I’ll help you tidy up .', 'Tranquilo. Te ayudo a ordenar.'), wrong: ['u16-turnup', 'u16-grewup'], phrase: 'u16-tidyup', hint: 'Ofrécete a ayudarle a ordenar.' } },
      { npc: L('Thanks ! What shall I do with these old magazines ?', '¡Gracias! ¿Qué hago con estas revistas viejas?') },
      { me: { answer: L('Throw them away !', '¡Tíralas!'), wrong: ['u16-callback', 'u16-goingout'], phrase: 'u16-throwaway', hint: 'Dile que las tire.' } },
      { npc: L('Good idea . Oh no , we’ve run out of coffee …', 'Buena idea. Ay, no, se nos ha acabado el café…') },
      { me: { answer: L('I’ll go to the shop . Don’t give up !', 'Voy yo a la tienda. ¡No te rindas!'), wrong: ['u16-lookafter', 'u16-takeafter'], phrase: 'u16-giveup', hint: 'Ve tú a la tienda y anímale.' } },
      { npc: L('You’re a star ! Can you pick my parents up at the station later ?', '¡Eres un sol! ¿Puedes recoger a mis padres en la estación luego?') },
      { me: { answer: L('Sure . I’ll pick them up at six .', 'Claro. Los recojo a las seis.'), wrong: ['u16-brokedown', 'u16-putaway'], phrase: 'u16-pickup', hint: 'Los recoges a las seis.' } },
    ],
  },
};

export default text;
