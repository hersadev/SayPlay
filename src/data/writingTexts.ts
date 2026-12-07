import { WRITING, type WritingTask, type WritingText } from './writing';

/*
 * El texto de cada redacción (consigna, lista y modelo). Solo lo usa su pantalla, que se
 * descarga al abrirla: así la lista de data/writing.ts no carga con todo esto al arrancar.
 */

/** Las del PET (B1): dos correos, una historia y un artículo, de unas 100 palabras. */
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
};

/** Una redacción entera: lo que se ve en la lista y su texto. */
export function writingTask(id: string): WritingTask | undefined {
  const meta = WRITING.find((w) => w.id === id);
  const t = WRITING_TEXTS[id];
  return meta && t ? { ...meta, ...t } : undefined;
}
