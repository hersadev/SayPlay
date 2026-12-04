/**
 * Lo nuevo de cada día en la portada: fiestas y costumbres de temporada de Francia y una
 * expresión del día (las idiomáticas son de lo que más se nota en un B1 o un B2).
 */

export interface DailyItem {
  id: string;
  emoji: string;
  en: string;
  es: string;
  /** Una o dos frases de contexto. */
  note: string;
  /** Lo que se dice ese día, si hay una frase típica. */
  say?: { en: string; es: string };
}

export interface SeasonalItem extends DailyItem {
  /** Primer y último día ('MM-DD'), ambos incluidos. Puede cruzar el año: 12-20 → 01-07. */
  from: string;
  to: string;
  /** Se anuncia con una cuenta atrás en las semanas de antes. */
  countdown?: boolean;
}

/**
 * Fiestas (de uno a cuatro días: salen esos días) y temas de temporada (periodos más
 * largos: se alternan con la expresión del día). Ordenados por fecha.
 */
export const SEASON: SeasonalItem[] = [
  // Enero
  {
    id: 'nouvel-an', from: '01-01', to: '01-01', countdown: true, emoji: '🥂',
    en: 'le jour de l’An', es: 'Año Nuevo',
    note: 'Después del réveillon de la Saint-Sylvestre, el 1 de enero se pasa en familia. Durante todo el mes se felicita el año a todo el mundo, también por escrito.',
    say: { en: 'Bonne année et bonne santé !', es: '¡Feliz año y mucha salud!' },
  },
  {
    id: 'epiphanie', from: '01-06', to: '01-06', emoji: '👑',
    en: 'l’Épiphanie', es: 'el Día de Reyes',
    note: 'Se come la galette des rois, un hojaldre con frangipane. Dentro hay una fève (una figurita): quien la encuentra es rey o reina y lleva la corona de papel.',
    say: { en: 'C’est moi qui ai la fève !', es: '¡Me ha tocado la figurita!' },
  },
  {
    id: 'galette', from: '01-02', to: '01-31', emoji: '🥧',
    en: 'la galette des rois', es: 'el roscón francés',
    note: 'Todo enero se vende galette en las panaderías. Para repartirla sin trampas, el más pequeño se mete debajo de la mesa y dice a quién va cada trozo.',
  },
  {
    id: 'soldes-hiver', from: '01-07', to: '02-03', emoji: '🛍️',
    en: 'les soldes d’hiver', es: 'las rebajas de invierno',
    note: 'En Francia las rebajas tienen fechas fijadas por ley: cuatro semanas en invierno y cuatro en verano. Fuera de ellas, las tiendas no pueden llamarlas «soldes».',
  },
  // Febrero
  {
    id: 'chandeleur', from: '02-02', to: '02-02', countdown: true, emoji: '🥞',
    en: 'la Chandeleur', es: 'la Candelaria (día de las crêpes)',
    note: 'Se hacen crêpes en casa. La tradición dice que, si das la vuelta a la primera con una moneda en la otra mano, tendrás dinero todo el año.',
    say: { en: 'On fait des crêpes ce soir ?', es: '¿Hacemos crêpes esta noche?' },
  },
  {
    id: 'saint-valentin', from: '02-14', to: '02-14', emoji: '💌',
    en: 'la Saint-Valentin', es: 'San Valentín',
    note: 'En francés casi todas las fiestas de santos son femeninas: la Saint-Valentin, la Saint-Sylvestre… porque se sobreentiende «la fête de saint…».',
  },
  {
    id: 'vacances-hiver', from: '02-08', to: '03-08', emoji: '⛷️',
    en: 'les vacances d’hiver', es: 'las vacaciones de invierno',
    note: 'Dos semanas de vacaciones escolares, repartidas por zonas (A, B y C) para que no todo el país vaya a esquiar a la vez.',
  },
  // Marzo
  {
    id: 'francophonie', from: '03-20', to: '03-20', emoji: '🌍',
    en: 'la Journée de la francophonie', es: 'el Día de la Francofonía',
    note: 'Más de 320 millones de personas hablan francés en el mundo, y casi la mitad vive en África. Es lengua oficial en 29 países.',
  },
  {
    id: 'printemps', from: '03-21', to: '04-15', emoji: '🌷',
    en: 'le printemps', es: 'la primavera',
    note: 'Con el cambio de hora de finales de marzo empiezan las terrasses: en cuanto sale el sol, los franceses toman el café fuera aunque haga fresco.',
    say: { en: 'On se met en terrasse ?', es: '¿Nos sentamos en la terraza?' },
  },
  // Abril
  {
    id: 'poisson-avril', from: '04-01', to: '04-01', countdown: true, emoji: '🐟',
    en: 'le poisson d’avril', es: 'el día de las bromas',
    note: 'El 1 de abril es el día de las bromas. Los niños intentan pegar un pez de papel en la espalda de alguien sin que se dé cuenta.',
    say: { en: 'Poisson d’avril !', es: '¡Inocente!' },
  },
  {
    id: 'paques', from: '04-02', to: '04-20', emoji: '🔔',
    en: 'Pâques', es: 'Semana Santa',
    note: 'En Francia los huevos de chocolate no los trae un conejo, sino las campanas: según la tradición vuelan a Roma y regresan el domingo dejando chocolate en los jardines.',
  },
  // Mayo
  {
    id: 'muguet', from: '05-01', to: '05-01', countdown: true, emoji: '🌿',
    en: 'le 1er mai', es: 'el Día del Trabajo',
    note: 'Se regala un ramito de muguet (lirio de los valles) para dar suerte. Ese día cualquiera puede venderlo en la calle sin licencia.',
    say: { en: 'Je t’ai apporté du muguet, ça porte bonheur.', es: 'Te he traído muguet, da buena suerte.' },
  },
  {
    id: 'victoire', from: '05-08', to: '05-08', emoji: '🕊️',
    en: 'le 8 mai 1945', es: 'el fin de la Segunda Guerra Mundial en Europa',
    note: 'Es festivo. Con los festivos de mayo, los franceses «hacen puente»: faire le pont. Si el festivo cae en jueves, el viernes también se libra.',
  },
  {
    id: 'cannes', from: '05-12', to: '05-24', emoji: '🎬',
    en: 'le Festival de Cannes', es: 'el Festival de Cine de Cannes',
    note: 'El premio principal es la Palme d’or. En francés, un film es el cine que se ve y le cinéma, también la sala: on va au cinéma.',
  },
  // Junio
  {
    id: 'bac', from: '06-10', to: '06-30', emoji: '📝',
    en: 'le bac', es: 'el examen de bachillerato',
    note: 'El baccalauréat empieza con el examen de filosofía: cuatro horas para un ensayo sobre preguntas como «¿Se puede ser libre sin el Estado?».',
  },
  {
    id: 'fete-musique', from: '06-21', to: '06-21', countdown: true, emoji: '🎸',
    en: 'la Fête de la musique', es: 'la Fiesta de la Música',
    note: 'En la noche más corta del año cualquiera puede tocar en la calle. Hay conciertos gratis en cada esquina hasta la madrugada.',
    say: { en: 'On va écouter des concerts ce soir ?', es: '¿Vamos a ver conciertos esta noche?' },
  },
  // Julio
  {
    id: 'soldes-ete', from: '06-24', to: '07-21', emoji: '🏷️',
    en: 'les soldes d’été', es: 'las rebajas de verano',
    note: 'Empiezan el último miércoles de junio. Un «bon plan» es una ganga, y si algo está «à moitié prix», está a mitad de precio.',
  },
  {
    id: 'tour-de-france', from: '07-01', to: '07-25', emoji: '🚴',
    en: 'le Tour de France', es: 'el Tour de Francia',
    note: 'El líder lleva el maillot jaune (amarillo). Media Francia lo ve por la tele después de comer, y la otra media se echa la siesta con él de fondo.',
  },
  {
    id: 'quatorze-juillet', from: '07-14', to: '07-14', countdown: true, emoji: '🎆',
    en: 'le 14 Juillet', es: 'la fiesta nacional',
    note: 'Recuerda la toma de la Bastilla en 1789. Hay desfile militar por los Campos Elíseos, bailes de bomberos y fuegos artificiales por la noche.',
    say: { en: 'On va voir le feu d’artifice ?', es: '¿Vamos a ver los fuegos artificiales?' },
  },
  // Agosto
  {
    id: 'grandes-vacances', from: '07-26', to: '08-25', emoji: '🏖️',
    en: 'les grandes vacances', es: 'las vacaciones de verano',
    note: 'En agosto París se vacía: muchas panaderías y tiendas cierran con un cartel de «fermeture annuelle». Los atascos del primer sábado tienen nombre propio: les chassés-croisés.',
  },
  {
    id: 'assomption', from: '08-15', to: '08-15', emoji: '☀️',
    en: 'le 15 août', es: 'la Asunción',
    note: 'El punto álgido del verano: festivo nacional, fuegos artificiales en la costa y carreteras llenas.',
  },
  // Septiembre
  {
    id: 'rentree', from: '08-26', to: '09-20', emoji: '🎒',
    en: 'la rentrée', es: 'la vuelta al cole y al trabajo',
    note: 'En Francia la rentrée marca el comienzo real del año: vuelven el colegio, la política, las series nuevas y hasta los libros (la rentrée littéraire).',
    say: { en: 'Bonne rentrée !', es: '¡Feliz vuelta!' },
  },
  {
    id: 'patrimoine', from: '09-19', to: '09-20', emoji: '🏛️',
    en: 'les Journées du patrimoine', es: 'las Jornadas del Patrimonio',
    note: 'Un fin de semana al año se pueden visitar gratis edificios que normalmente están cerrados, como el palacio del Elíseo.',
  },
  // Octubre
  {
    id: 'vendanges', from: '09-21', to: '10-20', emoji: '🍇',
    en: 'les vendanges', es: 'la vendimia',
    note: 'Muchos estudiantes se pagan el curso vendimiando en Borgoña o Burdeos. Un vin rouge, blanc o rosé; y «un verre de trop» es una copa de más.',
  },
  {
    id: 'nuit-blanche', from: '10-03', to: '10-04', emoji: '🌙',
    en: 'la Nuit blanche', es: 'la Noche en Blanco',
    note: 'Museos y exposiciones abren toda la noche en París. Ojo: «passer une nuit blanche» también es pasar la noche sin dormir.',
  },
  // Noviembre
  {
    id: 'toussaint', from: '11-01', to: '11-01', countdown: true, emoji: '🕯️',
    en: 'la Toussaint', es: 'Todos los Santos',
    note: 'Se llevan crisantemos al cementerio. Por eso en Francia nunca se regalan crisantemos a nadie: son la flor de los difuntos.',
  },
  {
    id: 'armistice', from: '11-11', to: '11-11', emoji: '🎖️',
    en: 'le 11 Novembre', es: 'el Armisticio de 1918',
    note: 'Festivo en recuerdo del fin de la Primera Guerra Mundial. Todos los pueblos de Francia tienen su monumento a los caídos.',
  },
  {
    id: 'beaujolais', from: '11-19', to: '11-21', emoji: '🍷',
    en: 'le beaujolais nouveau', es: 'el vino joven del año',
    note: 'El tercer jueves de noviembre sale a la venta el primer vino del año. En los bares se anuncia con un cartel: «Le beaujolais nouveau est arrivé !».',
  },
  // Diciembre
  {
    id: 'marches-noel', from: '11-26', to: '12-23', emoji: '🎄',
    en: 'les marchés de Noël', es: 'los mercados de Navidad',
    note: 'Los más famosos son los de Alsacia, como el de Estrasburgo. Se pasea con un vin chaud (vino caliente con especias) en la mano.',
    say: { en: 'Un vin chaud, s’il vous plaît !', es: '¡Un vino caliente, por favor!' },
  },
  {
    id: 'noel', from: '12-24', to: '12-25', countdown: true, emoji: '🎅',
    en: 'Noël', es: 'Navidad',
    note: 'La gran cena es el 24 por la noche, el réveillon: ostras, foie gras y, de postre, la bûche de Noël, un pastel con forma de tronco.',
    say: { en: 'Joyeux Noël !', es: '¡Feliz Navidad!' },
  },
  {
    id: 'saint-sylvestre', from: '12-31', to: '12-31', countdown: true, emoji: '🎉',
    en: 'la Saint-Sylvestre', es: 'Nochevieja',
    note: 'No hay uvas: a medianoche la gente se besa bajo el muérdago (le gui) y se desea feliz año. Las felicitaciones se pueden mandar hasta el 31 de enero.',
    say: { en: 'Bonne année !', es: '¡Feliz año!' },
  },
];

/** Expresiones del día: las que se oyen a diario y que ningún libro de A1 enseña. */
export const DAILY_PHRASES: DailyItem[] = [
  { id: 'avoir-la-flemme', emoji: '🛋️', en: 'avoir la flemme', es: 'no tener ganas de nada', note: 'Muy familiar y muy usado: «J’ai la flemme d’aller courir» (me da pereza ir a correr).' },
  { id: 'poser-un-lapin', emoji: '🐇', en: 'poser un lapin', es: 'dar plantón', note: '«Il m’a posé un lapin»: no vino a la cita. Literalmente, «me puso un conejo».' },
  { id: 'coup-de-foudre', emoji: '⚡', en: 'un coup de foudre', es: 'un flechazo', note: 'Literalmente, un rayo. Se usa para personas, pero también para un piso o una ciudad.' },
  { id: 'ca-marche', emoji: '👍', en: 'Ça marche !', es: '¡Vale! / ¡Hecho!', note: 'Para aceptar un plan o confirmar un pedido. Los camareros lo dicen constantemente.' },
  { id: 'avoir-le-cafard', emoji: '🪳', en: 'avoir le cafard', es: 'estar de bajón', note: 'Un cafard es una cucaracha. «J’ai un peu le cafard ce soir»: esta noche estoy un poco triste.' },
  { id: 'faire-la-grasse-matinee', emoji: '😴', en: 'faire la grasse matinée', es: 'quedarse en la cama hasta tarde', note: 'Lo que se hace el domingo. En familiar se acorta: faire la grasse mat’.' },
  { id: 'casser-les-pieds', emoji: '🦶', en: 'casser les pieds', es: 'dar la lata', note: '«Tu me casses les pieds!» es «¡me estás dando la lata!». Más suave que otras variantes que oirás.' },
  { id: 'tomber-dans-les-pommes', emoji: '🍎', en: 'tomber dans les pommes', es: 'desmayarse', note: 'Literalmente, «caerse en las manzanas». Muy usado en la conversación.' },
  { id: 'ca-vaut-le-coup', emoji: '✅', en: 'Ça vaut le coup.', es: 'Merece la pena.', note: 'Y en negativo: «Ça ne vaut pas le coup». Un clásico para dar tu opinión en el oral del DELF.' },
  { id: 'en-avoir-marre', emoji: '😤', en: 'en avoir marre', es: 'estar harto', note: '«J’en ai marre de la pluie!»: ¡estoy harto de la lluvia! El en es obligatorio.' },
  { id: 'avoir-un-poil-dans-la-main', emoji: '✋', en: 'avoir un poil dans la main', es: 'ser un vago', note: 'Literalmente, tener un pelo en la mano… de no usarla nunca.' },
  { id: 'cest-pas-terrible', emoji: '😕', en: 'C’est pas terrible.', es: 'No es gran cosa.', note: 'Ojo: terrible en francés hablado suele ser «genial». «C’est pas terrible» quiere decir que no está muy bien.' },
  { id: 'quand-les-poules', emoji: '🐔', en: 'quand les poules auront des dents', es: 'cuando las ranas críen pelo', note: 'Para algo que no va a pasar nunca: cuando las gallinas tengan dientes.' },
  { id: 'mettre-les-pieds-dans-le-plat', emoji: '🍽️', en: 'mettre les pieds dans le plat', es: 'meter la pata', note: 'Sacar justo el tema que no había que sacar. Literalmente, meter los pies en el plato.' },
  { id: 'cest-la-vie', emoji: '🤷', en: 'C’est la vie.', es: 'Así es la vida.', note: 'Sí, los franceses lo dicen de verdad, y casi siempre con un encogimiento de hombros.' },
  { id: 'bon-courage', emoji: '💪', en: 'Bon courage !', es: '¡Ánimo!', note: 'Se le dice a quien tiene por delante algo pesado: un examen, una mudanza o simplemente el lunes.' },
  { id: 'avoir-du-pain-sur-la-planche', emoji: '🥖', en: 'avoir du pain sur la planche', es: 'tener mucho trabajo', note: '«Cette semaine, j’ai du pain sur la planche»: esta semana tengo un montón de cosas que hacer.' },
  { id: 'coup-de-main', emoji: '🤝', en: 'donner un coup de main', es: 'echar una mano', note: '«Tu peux me donner un coup de main?» es la forma más natural de pedir ayuda.' },
  { id: 'faire-la-bise', emoji: '😘', en: 'faire la bise', es: 'dar dos besos', note: 'Cuántos besos se dan depende de la región: dos en París, tres en el sur, hasta cuatro en algunas zonas del norte.' },
  { id: 'avoir-la-peche', emoji: '🍑', en: 'avoir la pêche', es: 'estar a tope de energía', note: 'Literalmente, tener el melocotón. También se dice avoir la frite (la patata frita).' },
  { id: 'raconter-des-salades', emoji: '🥗', en: 'raconter des salades', es: 'contar trolas', note: '«Arrête de me raconter des salades!»: ¡deja de contarme cuentos!' },
  { id: 'cest-pas-la-mer-a-boire', emoji: '🌊', en: 'Ce n’est pas la mer à boire.', es: 'No es para tanto.', note: 'Para algo que parece difícil pero no lo es: no hay que beberse el mar.' },
  { id: 'il-pleut-des-cordes', emoji: '🌧️', en: 'Il pleut des cordes.', es: 'Llueve a cántaros.', note: 'Literalmente, llueven cuerdas. En Bélgica dicen il drache.' },
  { id: 'jai-hate', emoji: '🤩', en: 'J’ai hâte !', es: '¡Qué ganas!', note: '«J’ai hâte de te voir»: tengo muchas ganas de verte. Muy útil y muy natural.' },
  { id: 'du-coup', emoji: '🔁', en: 'du coup', es: 'así que, entonces', note: 'La muletilla más oída en Francia: «Du coup, on fait quoi?». En un examen escrito, mejor «donc».' },
  { id: 'bref', emoji: '✂️', en: 'Bref.', es: 'En fin. / Total, que…', note: 'Para cortar una historia larga e ir al grano. Muy natural en la conversación.' },
  { id: 'ca-me-dit', emoji: '💭', en: 'Ça te dit ?', es: '¿Te apetece?', note: '«Un ciné ce soir, ça te dit?». Para contestar: «Ah oui, ça me dit bien!» o «Bof, pas trop».' },
  { id: 'nimporte-quoi', emoji: '🙄', en: 'N’importe quoi !', es: '¡Qué tontería!', note: 'También significa «cualquier cosa»: «Je mange n’importe quoi».' },
  { id: 'avoir-le-seum', emoji: '😩', en: 'avoir le seum', es: 'estar mosqueado', note: 'Argot muy extendido entre los jóvenes, sobre todo cuando algo sale mal por mala suerte.' },
  { id: 'chercher-midi-a-quatorze-heures', emoji: '🕑', en: 'chercher midi à quatorze heures', es: 'buscarle tres pies al gato', note: 'Complicar algo que es sencillo: buscar el mediodía a las dos de la tarde.' },
  { id: 'les-doigts-dans-le-nez', emoji: '👃', en: 'les doigts dans le nez', es: 'con la gorra, sin esfuerzo', note: '«Il a eu son DELF les doigts dans le nez»: aprobó el DELF sin despeinarse.' },
  { id: 'en-fait', emoji: '💡', en: 'en fait', es: 'en realidad', note: 'Se pronuncia la t final: [ɑ̃fɛt]. Para matizar o corregir lo que se acaba de decir.' },
  { id: 'cest-pas-grave', emoji: '😌', en: 'C’est pas grave.', es: 'No pasa nada.', note: 'La respuesta típica a una disculpa. En el escrito, con ne: «Ce n’est pas grave».' },
  { id: 'avoir-les-yeux-plus-gros', emoji: '👀', en: 'avoir les yeux plus gros que le ventre', es: 'llenar el plato más de lo que puedes comer', note: 'Literalmente, tener los ojos más grandes que la barriga. Vale también para proyectos demasiado ambiciosos.' },
  { id: 'revenons-a-nos-moutons', emoji: '🐑', en: 'Revenons à nos moutons.', es: 'Volvamos a lo que íbamos.', note: 'Viene de una farsa medieval. Muy útil para reconducir una conversación o una exposición oral.' },
  { id: 'il-ne-faut-pas-pousser', emoji: '🛑', en: 'Faut pas pousser !', es: '¡Tampoco te pases!', note: 'Cuando alguien exagera o abusa. Literalmente, «no hay que empujar».' },
  { id: 'en-meme-temps', emoji: '⚖️', en: 'en même temps', es: 'por otro lado', note: 'Además de «al mismo tiempo», sirve para matizar: «C’est cher. En même temps, c’est de la qualité».' },
  { id: 'cest-le-bouquet', emoji: '💐', en: 'C’est le bouquet !', es: '¡Lo que faltaba!', note: 'Irónico: cuando a algo que ya iba mal se le suma otra desgracia.' },
  { id: 'petit-a-petit', emoji: '🐦', en: 'Petit à petit, l’oiseau fait son nid.', es: 'Poco a poco se va lejos.', note: 'Literalmente, «poco a poco, el pájaro hace su nido». El refrán de quien estudia un rato cada día.' },
  { id: 'vouloir-cest-pouvoir', emoji: '🏔️', en: 'Vouloir, c’est pouvoir.', es: 'Querer es poder.', note: 'Para los días en que el subjuntivo se te resiste.' },
];
