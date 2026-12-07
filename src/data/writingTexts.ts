import { WRITING, type WritingTask, type WritingText } from './writing';

/*
 * El texto de cada redacción (consigna, lista y modelo). Solo lo usa su pantalla, que se
 * descarga al abrirla: así la lista de data/writing.ts no carga con todo esto al arrancar.
 */

/** Las del PET (B1), de unas 100 palabras, y las del First (B2), de 140 a 190. */
export const WRITING_TEXTS: Record<string, WritingText> = {
  w1: {
    promptEn:
      'Your English friend Sam has sent you this email: “Great news! I’ve just booked my flight to Spain for July. Have you ever been to the north of Spain? What should I see there? And can I stay with you for a few days?” Write your email to Sam, answering all the questions. Write about 100 words.',
    prompt:
      'Tu amigo inglés Sam te escribe: «¡Buenas noticias! Acabo de reservar el vuelo a España para julio. ¿Has estado alguna vez en el norte? ¿Qué debería ver allí? ¿Y me puedo quedar en tu casa unos días?». Contéstale respondiendo a todas sus preguntas, en unas 100 palabras.',
    checklist: [
      '¿Has saludado a Sam y le has dado las gracias por su correo?',
      '¿Has contestado a las tres preguntas: si conoces el norte, qué debería ver y si se puede quedar en tu casa?',
      '¿Has usado el present perfect para las experiencias (I’ve been, I’ve never…) y el past simple con un momento terminado (last summer)?',
      '¿Has unido las ideas con and, but, because y so?',
      '¿Has terminado con una despedida informal (See you soon!, Best wishes) y tu nombre?',
      '¿Tiene tu texto entre 100 y 120 palabras?',
    ],
    model: [
      'Hi Sam,',
      'Thanks for your email. That’s great news! I can’t wait to see you.',
      'Yes, I’ve been to the north of Spain many times. My grandparents live in Asturias, and I spent two weeks there last summer. You should visit Bilbao and the Guggenheim Museum, which is amazing. The beaches in Cantabria are beautiful too, but the water is very cold! Have you ever tried Spanish cider? You must try it.',
      'Of course you can stay with me. My flat is small, but there’s a sofa bed in the living room. Just tell me when your flight arrives and I’ll meet you at the airport.',
      'See you soon!',
      'Lucía',
    ],
    modelEs: [
      '¡Hola, Sam!',
      'Gracias por tu correo. ¡Qué buena noticia! Tengo muchas ganas de verte.',
      'Sí, he estado en el norte de España muchas veces. Mis abuelos viven en Asturias, y el verano pasado pasé allí dos semanas. Deberías visitar Bilbao y el Museo Guggenheim, que es increíble. Las playas de Cantabria también son preciosas, ¡pero el agua está muy fría! ¿Has probado alguna vez la sidra? Tienes que probarla.',
      'Claro que te puedes quedar en mi casa. Mi piso es pequeño, pero hay un sofá cama en el salón. Dime cuándo llega tu vuelo y te voy a buscar al aeropuerto.',
      '¡Hasta pronto!',
      'Lucía',
    ],
  },
  w2: {
    promptEn:
      'Your English teacher has asked you to write a story. Your story must begin with this sentence: “When I opened the door, I couldn’t believe my eyes.” Write your story in about 100 words.',
    prompt:
      'Tu profesora de inglés os pide una historia que empiece con esta frase: «When I opened the door, I couldn’t believe my eyes» (cuando abrí la puerta, no podía creer lo que veía). Escríbela en unas 100 palabras.',
    checklist: [
      '¿Empieza tu historia exactamente con la frase de la consigna?',
      '¿Has usado el past simple para lo que pasó y el past continuous para lo que estaba pasando (they were singing…)?',
      '¿Hay algo que ya había pasado antes, en past perfect (she had organised…)?',
      '¿Has ordenado el relato con at first, then, suddenly o in the end?',
      '¿Tiene la historia un final claro?',
      '¿Tiene tu texto entre 100 y 120 palabras?',
    ],
    model: [
      'When I opened the door, I couldn’t believe my eyes. All my friends were standing in the living room, and they were singing “Happy Birthday”.',
      'At first, I didn’t understand. My birthday was the next day, and I had planned a quiet evening at home. I had worked late, I was tired and I was wearing my oldest jumper.',
      'Then my sister came out of the kitchen with a huge chocolate cake. She had organised everything while I was at work. Suddenly, I wasn’t tired any more!',
      'We danced and laughed until two in the morning. In the end, it was the best birthday I’ve ever had.',
    ],
    modelEs: [
      'Cuando abrí la puerta, no podía creer lo que veía. Todos mis amigos estaban en el salón, de pie, cantando «Cumpleaños feliz».',
      'Al principio no entendí nada. Mi cumpleaños era al día siguiente, y había planeado una noche tranquila en casa. Había salido tarde del trabajo, estaba cansada y llevaba mi jersey más viejo.',
      'Entonces mi hermana salió de la cocina con una tarta de chocolate enorme. Lo había organizado todo mientras yo estaba trabajando. ¡De repente, ya no estaba cansada!',
      'Bailamos y nos reímos hasta las dos de la mañana. Al final, fue el mejor cumpleaños de mi vida.',
    ],
  },
  w3: {
    promptEn:
      'Your English friend Jo is going to rent the spare room in your flat for the summer. Jo has written: “I’m so excited! What do I need to bring? Are there any house rules? And what’s the best way to get from the airport to your flat?” Write your email to Jo, answering all the questions. Write about 100 words.',
    prompt:
      'Tu amiga inglesa Jo va a alquilar la habitación libre de tu piso este verano y te escribe: «¡Qué ilusión! ¿Qué tengo que llevar? ¿Hay normas en la casa? ¿Y cuál es la mejor forma de llegar del aeropuerto a tu piso?». Contéstale respondiendo a todas sus preguntas, en unas 100 palabras.',
    checklist: [
      '¿Has contestado a las tres preguntas de Jo?',
      '¿Has explicado las normas con must, mustn’t o have to?',
      '¿Has dicho lo que no hace falta con don’t have to o needn’t?',
      '¿Has dado algún consejo con el primer condicional (If you take the train, you’ll…)?',
      '¿Has empezado y terminado como en un correo a una amiga?',
      '¿Tiene tu texto entre 100 y 120 palabras?',
    ],
    model: [
      'Hi Jo,',
      'I’m excited too! You don’t have to bring sheets or towels, because I’ve got plenty. Just bring some summer clothes and a jumper for the evenings.',
      'There are only a few house rules. You must take your turn to clean the kitchen, and we mustn’t make any noise after eleven, because the neighbours have a baby. Oh, and you have to buy milk when it runs out!',
      'The best way to get here from the airport is the train. If you take the express, you’ll be in the centre in twenty minutes. Text me when you land and I’ll meet you at the station.',
      'Love,',
      'Marta',
    ],
    modelEs: [
      '¡Hola, Jo!',
      '¡Yo también estoy muy ilusionada! No hace falta que traigas sábanas ni toallas, porque tengo de sobra. Trae solo ropa de verano y un jersey para las noches.',
      'Hay pocas normas en casa. Tienes que limpiar la cocina cuando te toque, y no se puede hacer ruido después de las once, porque los vecinos tienen un bebé. ¡Ah, y tienes que comprar leche cuando se acabe!',
      'La mejor forma de llegar desde el aeropuerto es el tren. Si coges el exprés, estarás en el centro en veinte minutos. Escríbeme cuando aterrices y te voy a buscar a la estación.',
      'Un abrazo,',
      'Marta',
    ],
  },
  w4: {
    promptEn:
      'You see this announcement in an English-language magazine: “Articles wanted! City or village? Is life better in a big city or in a small village? Where would you prefer to live, and why?” Write your article in about 100 words.',
    prompt:
      'Ves este anuncio en una revista en inglés: «¡Buscamos artículos! ¿Ciudad o pueblo? ¿Se vive mejor en una gran ciudad o en un pueblo pequeño? ¿Dónde preferirías vivir tú, y por qué?». Escribe tu artículo en unas 100 palabras.',
    checklist: [
      '¿Tiene tu artículo un título que llame la atención?',
      '¿Has contestado a las dos preguntas del anuncio?',
      '¿Has dado tu opinión con I think, in my opinion o to be honest?',
      '¿Has comparado ventajas e inconvenientes con on the other hand, besides o the main problem is?',
      '¿Has usado algún relativo (who, which, where)?',
      '¿Le hablas directamente al lector, por ejemplo con una pregunta?',
      '¿Tiene tu texto entre 100 y 120 palabras?',
    ],
    model: [
      'City or village? Why not both?',
      'Have you ever dreamed of leaving the city? I grew up in a small village, and now I live in Madrid, so I know both.',
      'In my opinion, the city is the best place for young people. There are lots of jobs, and you can go to concerts every weekend. On the other hand, it’s noisy, crowded and very expensive.',
      'Life in a village is quieter and healthier. Besides, people know each other and help each other. The main problem is that there isn’t much to do.',
      'If I could choose, I’d live in a village which is close to a big city. That way, I’d have the best of both worlds!',
    ],
    modelEs: [
      '¿Ciudad o pueblo? ¿Por qué no los dos?',
      '¿Has soñado alguna vez con dejar la ciudad? Yo me crié en un pueblo pequeño y ahora vivo en Madrid, así que conozco los dos.',
      'En mi opinión, la ciudad es el mejor sitio para la gente joven. Hay mucho trabajo y puedes ir a conciertos todos los fines de semana. Por otro lado, es ruidosa, está abarrotada y es muy cara.',
      'La vida en un pueblo es más tranquila y más sana. Además, la gente se conoce y se ayuda. El problema principal es que no hay mucho que hacer.',
      'Si pudiera elegir, viviría en un pueblo que esté cerca de una gran ciudad. ¡Así tendría lo mejor de los dos mundos!',
    ],
  },

  // Las del First (B2): dos ensayos, un correo formal y una crítica, de 140 a 190 palabras.
  w5: {
    promptEn:
      'In your English class you have been talking about studying abroad. Now your teacher has asked you to write an essay: “Is it a good idea for students to spend a year at a university abroad?” Write about: 1. learning a language, 2. money, 3. your own idea. Give reasons for your point of view. Write your essay in 140–190 words.',
    prompt:
      'En clase de inglés habéis hablado de estudiar en el extranjero, y la profesora os pide un ensayo: «¿Es buena idea que los estudiantes pasen un año en una universidad extranjera?». Tienes que hablar de: 1. aprender el idioma, 2. el dinero, 3. una idea tuya. Da razones para tu opinión, en 140 a 190 palabras.',
    checklist: [
      '¿Has tratado los tres puntos: el idioma, el dinero y una idea tuya?',
      '¿Presentas el tema en el primer párrafo y das tu opinión clara en el último (In conclusion…)?',
      '¿Tiene cada idea su párrafo y la enlazas con conectores (On the other hand, However, Another point is…)?',
      '¿Has usado estructuras del B2: used to, get used to, relativos entre comas, un condicional?',
      'Un ensayo es un texto formal, ¿has evitado las contracciones?',
      '¿Tiene tu texto entre 140 y 190 palabras?',
    ],
    model: [
      'Every year, thousands of students spend part of their degree at a foreign university. Although it can be a wonderful experience, it is not always easy.',
      'The most obvious advantage is the language. When you live abroad, you have to use it every day, so you soon get used to understanding people and expressing yourself. I used to be very shy when I spoke English, but after a year in Oxford I was much more confident.',
      'On the other hand, it can be very expensive. Accommodation and travel cost a lot, and not every family can afford them. However, many universities offer scholarships, which help students who have less money.',
      'Another point is that living alone in a new country makes you more independent. You learn to solve problems, make new friends and organise your own life.',
      'In conclusion, I believe that spending a year abroad is worth it, despite the cost. If I had the chance again, I would definitely do it.',
    ],
    modelEs: [
      'Cada año, miles de estudiantes pasan parte de la carrera en una universidad extranjera. Aunque puede ser una experiencia maravillosa, no siempre es fácil.',
      'La ventaja más evidente es el idioma. Cuando vives fuera, tienes que usarlo todos los días, así que pronto te acostumbras a entender a la gente y a expresarte. Antes yo era muy tímido cuando hablaba inglés, pero después de un año en Oxford tenía mucha más seguridad.',
      'Por otro lado, puede ser muy caro. El alojamiento y los viajes cuestan mucho, y no todas las familias pueden permitírselo. Sin embargo, muchas universidades ofrecen becas, que ayudan a los estudiantes con menos dinero.',
      'Otra cuestión es que vivir solo en un país nuevo te hace más independiente. Aprendes a resolver problemas, a hacer amigos nuevos y a organizarte la vida.',
      'En conclusión, creo que pasar un año fuera merece la pena, a pesar de lo que cuesta. Si tuviera la oportunidad otra vez, lo haría sin dudarlo.',
    ],
  },
  w6: {
    promptEn:
      'You recently bought a pair of headphones from an online shop, but there were several problems with your order. Write an email to the shop explaining what went wrong and saying what you would like them to do. Write your email in 140–190 words.',
    prompt:
      'Hace poco compraste unos cascos en una tienda online, pero el pedido tuvo varios problemas. Escribe un correo a la tienda contando qué falló y qué quieres que hagan, en 140 a 190 palabras.',
    checklist: [
      '¿Empiezas con Dear Sir or Madam y terminas con Yours faithfully (o Dear Mr…, Yours sincerely)?',
      '¿Dices en la primera frase para qué escribes (I am writing to complain about…)?',
      '¿Ordenas los problemas con Firstly, Secondly, Finally?',
      '¿Dices con claridad qué quieres que hagan (I would be grateful if you could…)?',
      '¿Has evitado las contracciones y las expresiones coloquiales?',
      '¿Tiene tu texto entre 140 y 190 palabras?',
    ],
    model: [
      'Dear Sir or Madam,',
      'I am writing to complain about an order I placed on your website on 3rd March.',
      'Firstly, the headphones arrived a week later than promised, even though I had paid extra for next-day delivery. Secondly, the box was damaged and one of the cables was missing. Finally, when I tried them on, the left side did not work at all.',
      'I contacted your customer service department twice by phone. On both occasions, I was on hold for more than half an hour, and nobody was able to help me. I was told that someone would call me back, but nobody did.',
      'As you can imagine, I am very disappointed with your service. I would be grateful if you could refund the full price, including the delivery charge. Please find attached a copy of the receipt and some photos of the box.',
      'I look forward to hearing from you.',
      'Yours faithfully,',
      'Marta Gómez',
    ],
    modelEs: [
      'Estimados señores:',
      'Les escribo para quejarme de un pedido que hice en su página web el 3 de marzo.',
      'En primer lugar, los cascos llegaron una semana más tarde de lo prometido, aunque había pagado de más por la entrega en 24 horas. En segundo lugar, la caja estaba dañada y faltaba uno de los cables. Por último, cuando me los probé, el lado izquierdo no funcionaba en absoluto.',
      'Me puse en contacto dos veces por teléfono con su servicio de atención al cliente. En las dos ocasiones estuve en espera más de media hora y nadie pudo ayudarme. Me dijeron que alguien me llamaría, pero nadie lo hizo.',
      'Como podrán imaginar, estoy muy decepcionada con su servicio. Les agradecería que me devolvieran el importe completo, incluidos los gastos de envío. Les adjunto una copia del recibo y unas fotos de la caja.',
      'Quedo a la espera de su respuesta.',
      'Atentamente,',
      'Marta Gómez',
    ],
  },
  w7: {
    promptEn:
      'You see this announcement on an English-language website: “Reviews wanted! Have you been to a festival or a live show recently? Tell us what you saw, what was good and bad about it, and whether you would recommend it.” Write your review in 140–190 words.',
    prompt:
      'Ves este anuncio en una web en inglés: «¡Buscamos críticas! ¿Has ido hace poco a un festival o a un espectáculo en directo? Cuéntanos qué viste, qué tuvo de bueno y de malo y si lo recomendarías». Escribe tu crítica en 140 a 190 palabras.',
    checklist: [
      '¿Tiene tu crítica un título y dices pronto qué viste, dónde y cuándo?',
      '¿Hablas de lo bueno y de lo malo, con contraste (However, Although, On the other hand)?',
      '¿Usas adjetivos variados y precisos, no solo good y bad?',
      '¿Terminas con una recomendación clara?',
      'En una crítica se puede ser algo menos formal, ¿le hablas directamente al lector?',
      '¿Tiene tu texto entre 140 y 190 palabras?',
    ],
    model: [
      'A night of laughs in Edinburgh',
      'Last August I spent a week at the Edinburgh Fringe, the biggest arts festival in the world. Of all the shows I saw, my favourite was a stand-up comedy show by a Spanish comedian who has lived in Scotland for ten years.',
      'The venue was tiny, a room above a pub, and the seats were really uncomfortable. However, the moment she appeared on stage, nobody cared. Her stories about learning English, especially the one about telling her boss she was “embarrassed” when she meant “pregnant”, had the whole audience crying with laughter.',
      'What I liked most was that, unlike many comedians, she never made fun of the audience. On the other hand, a few jokes went on a bit too long, and some of the Scottish expressions were hard to follow.',
      'All in all, it was one of the best evenings of my trip. If you enjoy comedy and you are going to the Fringe, I would definitely recommend it. Book in advance, though: the tickets sell out fast!',
    ],
    modelEs: [
      'Una noche de risas en Edimburgo',
      'El pasado agosto pasé una semana en el Fringe de Edimburgo, el mayor festival de artes escénicas del mundo. De todos los espectáculos que vi, mi favorito fue un monólogo de una humorista española que lleva diez años viviendo en Escocia.',
      'El local era diminuto, una sala encima de un pub, y los asientos eran muy incómodos. Sin embargo, en cuanto salió al escenario, a nadie le importó. Sus historias sobre cómo aprendió inglés, sobre todo la de cuando le dijo a su jefe que estaba «embarrassed» queriendo decir «embarazada», hicieron llorar de risa a todo el público.',
      'Lo que más me gustó fue que, a diferencia de muchos humoristas, nunca se rió del público. Por otro lado, algunos chistes se alargaron demasiado y ciertas expresiones escocesas costaba seguirlas.',
      'En resumen, fue una de las mejores noches del viaje. Si te gusta el humor y vas a ir al Fringe, te lo recomiendo sin duda. Eso sí, reserva con antelación: ¡las entradas se agotan enseguida!',
    ],
  },
  w8: {
    promptEn:
      'In your English class you have been talking about learning languages. Now your teacher has asked you to write an essay: “Should every student learn two foreign languages at school?” Write about: 1. jobs, 2. travel, 3. your own idea. Give reasons for your point of view. Write your essay in 140–190 words.',
    prompt:
      'En clase de inglés habéis hablado de aprender idiomas, y el profesor os pide un ensayo: «¿Deberían todos los alumnos aprender dos lenguas extranjeras en el colegio?». Tienes que hablar de: 1. el trabajo, 2. los viajes, 3. una idea tuya. Da razones para tu opinión, en 140 a 190 palabras.',
    checklist: [
      '¿Has tratado los tres puntos: el trabajo, los viajes y una idea tuya?',
      '¿Das argumentos a favor y en contra antes de concluir?',
      '¿Ordenas las ideas con Firstly, Secondly, What is more, On the other hand, In conclusion?',
      '¿Has usado estructuras del B2: future perfect, be likely to, provided that, un relativo?',
      '¿Has evitado las contracciones y el «I think» en cada frase?',
      '¿Tiene tu texto entre 140 y 190 palabras?',
    ],
    model: [
      'In many countries, students already learn one foreign language at school, usually English. But should they learn two?',
      'Firstly, languages open doors in the job market. Companies are increasingly international, and someone who speaks two foreign languages is likely to find a better job. By the time today’s students finish university, this will have become even more important.',
      'Secondly, languages make travelling much more rewarding. If you can talk to local people, you understand their culture far better than a tourist who only reads the guidebook.',
      'On the other hand, timetables are already full, and some students struggle with just one language. Adding another one could mean less time for subjects such as maths or science. What is more, many schools do not have enough qualified teachers.',
      'In conclusion, I believe that learning two languages is a great advantage, provided that schools have the teachers and the time to do it properly. Otherwise, it would be better to teach one language well than two badly.',
    ],
    modelEs: [
      'En muchos países, los alumnos ya aprenden una lengua extranjera en el colegio, normalmente el inglés. Pero ¿deberían aprender dos?',
      'En primer lugar, los idiomas abren puertas en el mercado laboral. Las empresas son cada vez más internacionales, y quien habla dos lenguas extranjeras tiene más probabilidades de encontrar un trabajo mejor. Para cuando los alumnos de hoy terminen la universidad, esto se habrá vuelto todavía más importante.',
      'En segundo lugar, los idiomas hacen que viajar sea mucho más enriquecedor. Si puedes hablar con la gente del lugar, entiendes su cultura mucho mejor que un turista que solo lee la guía.',
      'Por otro lado, los horarios ya están llenos y a algunos alumnos les cuesta un solo idioma. Añadir otro podría suponer menos tiempo para asignaturas como las matemáticas o las ciencias. Además, en muchos colegios no hay suficientes profesores cualificados.',
      'En conclusión, creo que aprender dos idiomas es una gran ventaja, siempre que los colegios tengan los profesores y el tiempo para hacerlo bien. Si no, sería mejor enseñar un idioma bien que dos mal.',
    ],
  },
};

/** Una redacción entera: lo que se ve en la lista y su texto. */
export function writingTask(id: string): WritingTask | undefined {
  const meta = WRITING.find((w) => w.id === id);
  const t = WRITING_TEXTS[id];
  return meta && t ? { ...meta, ...t } : undefined;
}
