import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u7: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u7-whatareyoudoing', 'What are you doing ?', '¿Qué estás haciendo?', 'El present continuous (am, is, are + -ing) es para lo que está pasando ahora mismo.'),
    P('u7-cooking', 'I’m cooking dinner .', 'Estoy haciendo la cena', 'Cook dinner, hacer la cena. Be va con el sujeto (I’m) y la -ing, en el verbo principal.'),
    P('u7-fromhome', 'She’s working from home today .', 'Hoy trabaja desde casa (ella)', 'Con today, this week o at the moment, el continuous dice que es algo temporal: hoy sí, otros días no.'),
    P('u7-listening', 'Are you {listening|listen|listens} to me ?', '¿Me estás escuchando?', 'Listen to, escuchar a alguien o algo: siempre con to delante de lo que se escucha.'),
    P('u7-usually', 'I usually walk , but today I’m taking the bus .', 'Normalmente voy andando, pero hoy cojo el autobús', 'Usually, con el present simple: la costumbre. Today, con el continuous: lo de hoy.'),
    P('u7-likerain', 'He doesn’t {like|liking|likes} rain .', 'No le gusta la lluvia (a él)', 'Tras doesn’t, el verbo va sin -s. Y like, love, know o want casi nunca van en continuous: «he isn’t liking» suena raro.'),
    P('u7-understand', 'I don’t understand .', 'No lo entiendo', 'Understand tampoco va en continuous: nunca «I’m not understanding». Para que lo repitan: «Sorry?».'),
    P('u7-manchester', 'It rains a lot in Manchester .', 'Llueve mucho en Mánchester', 'Lo que pasa a menudo, en present simple: it rains. Lo de ahora mismo: «It’s raining».'),
    P('u7-wearing', 'I’m wearing a red jumper .', 'Llevo un jersey rojo', 'Wear, llevar puesto. El adjetivo va delante del nombre: a red jumper, nunca «a jumper red».'),
    P('u7-puton', 'Put your coat on .', 'Ponte el abrigo', 'Put on, ponerse; take off, quitarse. La partícula puede ir detrás del nombre: put your coat on o put on your coat.'),
    P('u7-looksgreat', 'That dress looks great on you .', 'Ese vestido te queda genial', 'Look great on someone, quedarle genial a alguien. También se dice «It really suits you».'),
    P('u7-size', 'What size are you ?', '¿Qué talla usas?', 'Las tallas británicas son otras: una 38 española es una 10 en el Reino Unido.'),
    P('u7-weather', 'What’s the weather like ?', '¿Qué tiempo hace?', 'Weather es el tiempo que hace; time, el del reloj. Aquí like no es gustar, sino «cómo».'),
    P('u7-raining', 'It’s {raining|rain|rains} again .', 'Está lloviendo otra vez', 'El tiempo lleva siempre it como sujeto: it’s raining, it’s cold. Nunca «is raining» a secas.'),
    P('u7-cold', 'It’s cold and windy today .', 'Hoy hace frío y viento', 'Hacer frío se dice con be: it’s cold. Windy, sunny, cloudy: adjetivos con -y.'),
    P('u7-lovelyday', 'What a lovely day !', '¡Qué día tan bonito!', 'What a + adjetivo + nombre, para exclamar. Lovely es muy británico: bonito, precioso, encantador.'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u7-w-coat', 'coat', 'abrigo', 'n.', 'La oa suena [əʊ], como en no: [kəʊt].'),
    W('u7-w-jumper', '[jum]per', 'jersey', 'n.', 'Británico; en Estados Unidos, sweater. En Navidad se lleva el Christmas jumper, cuanto más feo mejor.'),
    W('u7-w-shirt', 'shirt', 'camisa', 'n.', 'Una camiseta es a T-shirt. La ir suena como en girl: [ʃɜːt].'),
    W('u7-w-trousers', '[trou]sers', 'pantalones', 'n.', 'Siempre en plural: my trousers are… Ojo: pants, en británico, son los calzoncillos.'),
    W('u7-w-dress', 'dress', 'vestido', 'n.', 'Como verbo, vestirse: get dressed.'),
    W('u7-w-skirt', 'skirt', 'falda', 'n.', 'Sin e delante: [skɜːt], no «eskert».'),
    W('u7-w-shoes', 'shoes', 'zapatos', 'n.', 'A pair of shoes, un par de zapatos. La s final suena [z]: [ʃuːz].'),
    W('u7-w-trainers', '[trai]ners', 'zapatillas de deporte', 'n.', 'Británico; en Estados Unidos, sneakers.'),
    W('u7-w-scarf', 'scarf', 'bufanda; pañuelo', 'n.', 'El plural es scarves.'),
    W('u7-w-hat', 'hat', 'sombrero; gorro', 'n.', 'Una gorra con visera es a cap.'),
    W('u7-w-sunny', '[sun]ny', 'soleado', 'adj.', 'It’s sunny, hace sol. Sale del nombre sun con -y, y la n se dobla.'),
    W('u7-w-cloudy', '[clou]dy', 'nublado', 'adj.', 'De cloud, nube. El cielo gris es lo normal: overcast.'),
    W('u7-w-rain', 'rain', 'lluvia', 'n.', 'También es llover: it rains. La llovizna fina, tan británica, es drizzle.'),
    W('u7-w-snow', 'snow', 'nieve', 'n.', 'También es nevar: it’s snowing. Rima con go: [snəʊ].'),
    W('u7-w-fog', 'fog', 'niebla', 'n.', 'Foggy, con niebla. La niebla de Londres, la famosa pea-souper, ya es historia.'),
    W('u7-w-storm', 'storm', 'tormenta', 'n.', 'A thunderstorm, una tormenta con truenos.'),
    W('u7-w-hot', 'hot', 'caluroso; caliente', 'adj.', 'It’s hot, hace calor. Para la comida picante también se dice hot.'),
    W('u7-w-warm', 'warm', 'templado, cálido', 'adj.', 'Menos que hot: buen tiempo, sin pasar calor. Suena [wɔːm], como «uom».'),
    W('u7-w-wet', 'wet', 'mojado; lluvioso', 'adj.', 'A wet day, un día de lluvia. Lo contrario es dry.'),
    W('u7-w-degree', 'de[gree]', 'grado', 'n.', 'Twenty degrees, veinte grados. Los británicos mayores aún hablan en grados Fahrenheit.'),
  ],
  oral: {
    'u7-whatareyoudoing': { en: 'Whatcha doing ?', note: 'What are you se funde en «whatcha» al hablar deprisa, y la g final de doing casi no suena.' },
  },
  respond: {
    'u7-l1': [
      { context: 'Estás en la cocina preparando la cena.', npc: 'u7-whatareyoudoing', answer: 'u7-cooking', wrong: ['u7-fromhome', 'u3-workin'] },
      { context: 'Tu compañera de piso hoy no ha ido a la oficina.', npc: L('Where’s Priya ?', '¿Dónde está Priya?'), answer: 'u7-fromhome', wrong: ['u7-listening', 'u7-cooking'] },
      { context: 'Le cuentas algo a tu amigo y él no deja de mirar el móvil.', npc: L('Sorry , what ?', 'Perdona, ¿qué?'), answer: 'u7-listening', wrong: ['u6-howwas', 'u3-whattime'] },
    ],
    'u7-l2': [
      { context: 'Hoy llueve y vas en autobús, aunque normalmente vas andando.', npc: L('Are you walking to work today ?', '¿Vas andando al trabajo hoy?'), answer: 'u7-usually', wrong: ['u7-manchester', 'u7-understand'] },
      { context: 'Un señor te explica el camino muy deprisa y con mucho acento.', npc: L('Go down there , past the pub , then second left …', 'Baja por ahí, pasa el pub, luego la segunda a la izquierda…'), answer: 'u7-understand', wrong: ['u7-likerain', 'u5-straighton'] },
      { context: 'Tu amigo quiere ir de pícnic con su hermano Jack, pero va a llover.', npc: L('Let’s ask Jack to come !', '¡Digámosle a Jack que venga!'), answer: 'u7-likerain', wrong: ['u7-usually', 'u7-manchester'] },
    ],
    'u7-l3': [
      { context: 'Has quedado con una amiga y no te encuentra entre la gente.', npc: L('Where are you ? I can’t see you !', '¿Dónde estás? ¡No te veo!'), answer: 'u7-wearing', wrong: ['u7-size', 'u7-puton'] },
      { context: 'Tu amiga se prueba un vestido y le queda muy bien.', npc: L('What do you think ?', '¿Qué te parece?'), answer: 'u7-looksgreat', wrong: ['u7-puton', 'u7-wearing'] },
      { context: 'Hace frío y tu hijo va a salir sin abrigo.', npc: L('Bye , Mum ! I’m going out !', '¡Adiós, mamá! ¡Me voy!'), answer: 'u7-puton', wrong: ['u7-size', 'u7-looksgreat'] },
    ],
    'u7-l4': [
      { context: 'Miras por la ventana: llueve otra vez.', npc: 'u7-weather', answer: 'u7-raining', wrong: ['u7-lovelyday', 'u7-size'] },
      { context: 'Hace sol y una temperatura perfecta.', npc: L('Morning ! Nice weather , isn’t it ?', '¡Buenos días! Hace buen tiempo, ¿verdad?'), answer: 'u7-lovelyday', wrong: ['u7-cold', 'u7-raining'] },
    ],
  },
  turns: {
    'u7-c': [
      { npc: L('Hi ! It’s Chloe . What are you doing ?', '¡Hola! Soy Chloe. ¿Qué estás haciendo?') },
      { me: { answer: 'u7-cooking', wrong: ['u7-size', 'u7-lovelyday'], hint: 'Estás haciendo la cena.' } },
      { npc: L('Mmm ! Is it sunny in London ?', '¡Mmm! ¿Hace sol en Londres?') },
      { me: { answer: L('No , it’s raining again .', 'No, está lloviendo otra vez.'), wrong: ['u7-puton', 'u7-usually'], phrase: 'u7-raining', hint: 'Llueve, como siempre.' } },
      { npc: L('Really ? Here it’s warm and sunny !', '¿En serio? ¡Aquí hace calorcito y sol!') },
      { me: { answer: 'u7-whatareyoudoing', wrong: ['u7-likerain', 'u7-wearing'], hint: 'Pregúntale qué está haciendo ella.' } },
      { npc: L('I’m sitting in the park . I’m wearing shorts !', 'Estoy sentada en el parque. ¡Llevo pantalones cortos!') },
      { me: { answer: L('Shorts ? I’m wearing a jumper and a scarf !', '¿Pantalones cortos? ¡Yo llevo jersey y bufanda!'), wrong: ['u7-weather', 'u7-fromhome'], phrase: 'u7-wearing', hint: 'Tú vas muy abrigado.' } },
      { npc: L('Ha ! Welcome to Britain !', '¡Ja! ¡Bienvenido a Gran Bretaña!') },
    ],
  },
};

export default text;
