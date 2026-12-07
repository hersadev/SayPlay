# Hoja de ruta de SayPlay

SayPlay es la app de inglés de la familia de NiponPlay (japonés) y MerciPlay (francés). Parte de
una copia del motor de MerciPlay, el más reciente, y lo adapta; no hay motor compartido, así que
las mejoras se pasan a mano de una app a otra.

**Decisiones de partida**

- Inglés **británico**, con los exámenes de Cambridge como referencia (KET, PET, First, Advanced).
- Ruta con forma de **metro de Londres**: zona 1 = A1, zona 2 = A2, zona 3 = B1, zona 4 = B2,
  zona 5 = C1.
- Meta: **C1**. Es para cualquiera, pero el peso está en lo alto: el A1 y el A2 son cortos y el
  grueso va en B1–C1, con un examen de nivel para no tener que recorrer lo que ya se sabe.

## Qué se hereda de MerciPlay

Ruta por zonas del MCER, lecciones que se generan a partir de frases en notación compacta,
`verify` con 40 semillas por lección, repaso espaciado, rachas con salvavidas, sellos, historias,
curiosidades, lo del día, examen para saltar líneas, copia de seguridad, estaciones de
vocabulario, pares mínimos, notas «Así se dice de verdad», modo difícil de las conversaciones y
redacciones de examen con lista para revisar y modelo.

## Fase 0 · Arranque ✅

- [x] Copia de MerciPlay sin historial, dependencias ni build.
- [x] Repositorio `hersadev/SayPlay` conectado.
- [x] Nombre, clave de guardado (`sayplay:v1`), manifest, portada HTML, sitemap, puerto (5175) y
      service worker.
- [x] El workflow comprueba y compila en cada push, pero solo publica a mano hasta la fase 2.
- [x] GitHub Pages activado (Source: GitHub Actions) en https://hersadev.github.io/SayPlay/.

El contenido de francés se queda como andamio: quitarlo antes de adaptar el motor rompería
`verify`. Se sustituye en las fases 1 y 2.

## Fase 1 · Adaptar el motor al inglés ✅

- [x] **Voz y reconocimiento** en `en-GB` (si no hay voz británica, una de Irlanda o Australia
      antes que la americana).
- [x] **Corrección** (`answer.ts`): fuera las tildes y la tipografía francesa. Las contracciones
      valen igual que la forma entera (*I'm* = *I am*, *don't* = *do not*, *can't* = *cannot*;
      *'s* y *'d* con sus dos lecturas). La ortografía americana se acepta con aviso
      («En británico: colour»).
- [x] **Género** fuera: sin `fem`, sin `GENDER=f` ni ajuste en el perfil, y sin teclas de tildes.
- [x] **Vocabulario** sin artículo: categoría (*n., v., adj., phr. v.*…) y sílaba tónica entre
      corchetes al escribirla (`pho[to]graphy`), que se enseña como *phoTOgraphy*.
- [x] **Formas verbales**: un verbo se escribe por sus partes (`go/went/gone`) y las seis formas
      salen solas en nueve tiempos (del *present simple* al *would*), en afirmativa, negativa
      (*don't/doesn't/didn't*) y pregunta (hueco en *Do/Does/Did*). Los irregulares enseñan su
      serie (*go – went – gone*) y las opciones incorrectas salen de los errores típicos
      (*goes* por *go*, *has went*, *didn't went*).
- [x] **Tipos**: el campo `fr` pasa a `en`.
- [x] **Líneas**: nombres reales (`data/tube.ts`) con abreviatura de tres letras para la insignia
      (VIC·01) y los colores del estándar de TfL; zonas 1–5 con el C1. Insignia rectangular, sin
      roundel. El salvavidas de la racha es un **paraguas**.
- [x] **Textos**: interfaz en inglés donde era francés, Cambridge en lugar de DELF, rangos
      (*Tourist* → *Wordsmith*), ánimos, logros, tarjetas para compartir e iconos.
- [x] **verify**: reglas del inglés (contracciones, ortografía, palabras, verbos de prueba en todos
      los tiempos y modos, nombres y colores de las líneas).

El andamio en francés siguió en pie hasta la fase 2, que lo retiró. Las redacciones conservaron en
`verify` los largos del DELF hasta que llegaron las de Cambridge (fase 4).

## Fase 2 · Zona 1 (A1), corta, y primera versión pública ✅

| Línea | Tema | Gramática |
|---|---|---|
| Victoria | *Hello!* | *to be*, nombre, origen |
| Central | *My family* | *have got*, posesivos, números |
| Circle | *My day* | *present simple*, la *-s*, la hora, la frecuencia |
| Piccadilly | *At the café* | *can I have…?*, *some/any*, *there is/are* |

- [x] **Las cuatro líneas**, cada una con 4 o 5 lecciones de frases, 2 estaciones de vocabulario,
      su conversación, su guía y sus tablas de verbos (*be*, *have got* y el *present simple* en
      afirmativa, negativa y pregunta).
- [x] **Pronunciación, primera parte**: no se lee como se escribe, la *schwa*, sin *e* de apoyo
      ante *s* + consonante, la *h* frente a la *j*, la *r* británica, vocales largas y cortas, la
      *v* frente a la *b* y las terminaciones *-s* y *-ed*. Pares mínimos: *ship/sheep*,
      *full/fool*, *cat/cut/cart*, *very/berry*, uno en cada línea.
- [x] **Examen de nivel en la bienvenida** (nuevo): «Ya sé algo de inglés» lleva a un test por
      bloques (A1, A2, B1, B2) que se para al suspender uno; coloca en A2, B1 o B2 y da por
      saltadas las líneas anteriores (sus frases pasan al repaso).
- [x] **Fuera el andamio en francés**: las líneas 5 a 24, las historias, las curiosidades, las
      redacciones y lo del día. Lo que aún no tiene contenido en inglés no se enseña (la pestaña
      Historias, lo del día, sus sellos) y vuelve solo cuando llegue en las fases 3 y 4.
- [x] Se vuelve a publicar con cada push.

## Fase 3 · Zona 2 (A2): las siete líneas de metro restantes ✅

| Línea | Tema | Gramática |
|---|---|---|
| Northern | *Around town* (por la ciudad) | indicaciones, imperativo, *next to / opposite / between*, transporte |
| District | *Last weekend* | *was/were*, *past simple* regular e irregular, *did* |
| Jubilee | *Right now* | *present continuous* frente a *simple*; ropa y tiempo |
| Bakerloo | *Making plans* | *going to*, *will*, el continuous para planes; invitar y rechazar |
| Metropolitan | *At the doctor’s* | *should*, *have to / don’t have to*; el cuerpo y la farmacia |
| Hammersmith & City | *Flat hunting* | comparativos, superlativos, *too* |
| Waterloo & City | *Work and small talk* | *I’d like*, *could you…?*, verbo + *-ing* o *to* |

- [x] **Las siete líneas**, cada una con 4 lecciones de frases, 2 estaciones de vocabulario de 10
      palabras, su conversación y su guía: 112 frases y 140 palabras nuevas, con su significado
      en el glosario.
- [x] **20 tablas de verbos nuevas**: el *past simple* (regular, irregular, negativa y pregunta),
      el *present continuous* (afirmativa, negativa, pregunta y planes), *will* y *won’t*,
      *don’t have to*, *would like* y *enjoy* + *-ing*. *Going to* y los modales (*should*,
      *could*) se practican con frases: el motor solo conjuga tiempos.
- [x] **Pronunciación, segunda parte**: siete pares mínimos nuevos, uno por línea: *walk/work*,
      *work/worked* (la *-ed*), *bed/bad*, *yes/Jess*, *pot/port*, *ship/chip* y *they/day*.
- [x] **«Así se dice de verdad»**: *gonna*, *wanna*, *whatcha* y *whadja*.
- [x] **Las primeras historias**, con sus sellos: *The first day* (tras la Piccadilly), *Lost on
      the Northern line* (tras la Northern), *The Sunday barbecue* (tras la Bakerloo) y *The
      interview* (tras la Waterloo & City).
- [x] **Lo del día**: 54 fiestas y temas de temporada repartidos por los doce meses (Burns Night,
      Pancake Day, Bonfire Night, Boxing Day…), 108 expresiones y 111 datos curiosos («¿Sabías
      que…?», nuevo). Expresiones y datos se alternan en una rotación de 219 días; `verify`
      comprueba que nada se repite en medio año.
- [x] **Curiosidades**: las colas, el té, el *sorry* y las rondas en el pub, con cuatro palabras
      cada una. La pestaña Historias enseña ya historias y curiosidades; las redacciones llegan
      con la fase 4.

En total, con la zona 2: 11 líneas, 78 lecciones, 179 frases, 220 palabras de vocabulario, 31
tablas de verbos y 4 historias; `verify` genera unos 72.000 ejercicios.

## Fase 4 · Zona 3 (B1): Elizabeth line, DLR y Overground ✅

| Línea | Tema | Gramática |
|---|---|---|
| Elizabeth | *Have you ever…?* | *present perfect* (*ever/never, already/yet/just*) frente al *past simple* |
| DLR | *How long…?* | *for/since*, *present perfect continuous* |
| Lioness | *What happened?* | contar historias: *past continuous*, *past perfect* |
| Mildmay | *What if…?* | condicionales 1 y 2, *unless*, *if I were you* |
| Windrush | *Get on with it* | **phrasal verbs** del día a día |
| Weaver | *House rules* | *must / mustn't / have to / don't have to*, *be allowed to* |
| Suffragette | *It was built by…* | pasiva y estilo indirecto básico |
| Liberty | *In my opinion* | opinar; relativos especificativos |

- [x] **Las ocho líneas**, con 5 lecciones de frases cada una (una más que en el A2: el peso va en
      lo alto), 2 estaciones de vocabulario de 10 palabras, su conversación y su guía: 160 frases y
      170 palabras nuevas, con su significado en el glosario.
- [x] **Falsos amigos**: una tercera estación en la Liberty (*actually*, *embarrassed*,
      *sensible*, *carpet*, *library*, *eventually*, *sympathetic*, *pretend*, *lecture*,
      *constipated*), más avisos en las notas (*realise*, *argument*, *reason*).
- [x] **19 tablas de verbos nuevas**: el *present perfect* (afirmativa y pregunta), el *perfect
      continuous* (pregunta), el *past continuous*, el *past perfect*, *will* y *would* en los
      condicionales, *phrasal verbs* y *had to*. La pasiva, el estilo indirecto y los modales se
      practican con frases: el motor solo conjuga tiempos.
- [x] **Pronunciación, tercera parte**: ocho pares mínimos nuevos, uno por línea: *think/sink*,
      *three/tree*, *Sue/zoo*, *sing/sin*, *cheap/jeep*, *coat/caught*, *hurt/heart* y *cap/cab*.
- [x] **«Así se dice de verdad»**: *lemme*, *gotta*, *innit* y la *t* que se traga (*ge’ on*).
- [x] **Redacciones del PET**: dos correos, una historia y un artículo de 100–120 palabras, con su
      consigna, una lista para revisar el texto y un modelo. Vuelve la vista «Escribir» de la pestaña
      Historias, y `verify` usa ya los largos de Cambridge.
- [x] **Dos historias más**: *The power cut* (tras la Lioness) y *The missing painting* (tras la
      Suffragette).

En total, con la zona 3: 19 líneas, 143 lecciones, 339 frases, 390 palabras de vocabulario, 50
tablas de verbos, 6 historias y 4 redacciones; `verify` genera unos 131.000 ejercicios.

## Fase 5 · Zona 4 (B2): trenes que salen de Londres ✅

Líneas con el nombre de su destino y un color propio, y una última de simulacro.

| Línea | Tema | Gramática |
|---|---|---|
| Oxford | *I used to…* | *used to / would*, *be used to / get used to*, relativos explicativos |
| Brighton | *If only…* | condicional 3, *wish / if only*, *should have* |
| Bath | *It must have been…* | deducción en presente y en pasado (*must have*, *can’t have*, *might have*) |
| Manchester | *I’d like to complain* | causativa (*have something done*), registro formal y reclamaciones |
| Edinburgh | *Although…* | *although / even though*, *despite / in spite of*, *whereas*, *however* |
| York | *He denied it* | *reporting verbs* (*deny* + *-ing*, *promise to*, *accuse of*) y estilo indirecto |
| Cardiff | *This time next year* | *future continuous*, *future perfect*, *be about to / likely to* |
| Cambridge | *Exam day* | **simulacro**: una lección por parte del *Use of English* y la prueba oral |

- [x] **Las ocho líneas**, con 5 lecciones de frases, **3 estaciones de vocabulario** de 10
      palabras, su conversación y su guía: 160 frases y 240 palabras nuevas, con su significado en
      el glosario. La zona dice en el plano que el B2 pide unas 4.000 palabras y que la ruta sola
      no llega.
- [x] **Tres tiempos nuevos en el motor**: *future continuous* (*will be working*), *future
      perfect* (*will have finished*) y el *would have* del condicional 3, en afirmativa, negativa
      y pregunta. **10 tablas de verbos nuevas**.
- [x] **Ejercicios del First** (nuevo): 71 fichas escritas a mano, repartidas por las lecciones
      de la zona: transformación con palabra dada, formación de palabras, *open cloze* y el error
      típico del hispanohablante (*people is*, *I have 25 years*, *depend of*, *despite of*), que
      se encuentra tocando la palabra. Se escriben como en el examen (sin teclado, se elige entre
      tres), salen dos por lección (cuatro en la Cambridge) y entran en el repaso espaciado.
- [x] **La línea del simulacro**: la Cambridge trabaja una parte del *Use of English* en cada
      lección, con el doble de fichas, y su conversación es la prueba oral con la examinadora.
- [x] **Pronunciación, cuarta parte**: ocho pares mínimos nuevos, uno por línea: *light/right*,
      *west/vest*, *hair/air*, *fan/van*, *bear/beer*, *won’t/want*, *thirteen/thirty* y
      *look/luck*.
- [x] **«Así se dice de verdad»**: *useta*, *shoulda*, *musta*, *s’posed to*, *flyin’*, la *t*
      que se traga en *sor’ it out* y *you better*.
- [x] **Redacciones del First** (140–190 palabras): dos ensayos, un correo formal de queja y una
      crítica, con su consigna, la lista para revisar y un modelo.
- [ ] Historias del B2.

En total, con la zona 4: 27 líneas, 215 lecciones, 499 frases, 630 palabras de vocabulario, 60
tablas de verbos, 71 fichas del First, 6 historias y 8 redacciones.

## Fase 6 · Zona 5 (C1)

- Inversión (*Never have I…*, *Not only…*).
- *Cleft sentences*.
- Pasiva para tomar distancia (*He is said to…*).
- Matizar (*tend to*, *arguably*).
- Alternativas a *if* (*provided*, *were I to*).
- *Idioms* y colocaciones.
- Ironía y *understatement* británicos («*not bad*» = genial; «*I'll bear it in mind*» = no).

Además: ensayos del Advanced (220–260 palabras) y un simulacro final.

## En todas las fases

- **«Así se dice de verdad»** con el habla conectada: *gonna*, *wanna*, *innit*, *cuppa*, la *t*
  que se pierde (*wa'er*).
- **Vocabulario**: en B2 y C1, tres estaciones por línea. Recorrer la ruta no da por sí solo las
  4.000–8.000 palabras que piden esos niveles, y la app lo dirá así.
- **Voces grabadas** (opcional): Piper tiene voces `en_GB`; revisar la licencia de cada una antes
  de usarla.

## En pantalla: frases de cine y series

Una cuarta vista en la pestaña Historias con frases célebres del cine y la televisión británicos.
Cada ficha da la cita (corta, con su obra y su año), quién la dice, por qué se dice así (la
gramática, el registro y la cultura que hay detrás) y cuatro palabras para practicar. Se
desbloquea al terminar la lección en la que se ve su gramática.

**Límite**: solo citas breves con fines docentes (`verify` no deja pasar de 20 palabras). Nada de
escenas enteras, audios, fotogramas ni carteles: la voz es la del sintetizador. Cada cita se
comprueba palabra por palabra antes de añadirla, porque muchas circulan mal citadas.

- [x] **16 fichas de la zona 1 a la 3**: *Bond. James Bond.*, *You’re a wizard, Harry*, *Nobody
      expects the Spanish Inquisition!*, *Lovely jubbly!*, *Don’t mention the war!*, *Notting
      Hill*, *The Italian Job*, *What’s occurring?*, *It’s just a flesh wound*, *Doctor Who*,
      *Downton Abbey*, *Sherlock*, *Four Weddings and a Funeral*, las dos de *Paddington* y *Love
      Actually*.
- [x] **Práctica**: la cita se presenta, se ordena, se completa su hueco (*you’re/your*,
      *bigger/more big*, *actually/currently*) y, con voz, se escribe al dictado; sus palabras
      entran en el repaso espaciado como las de las curiosidades.
- [x] **Sellos**: *Claqueta* (3 fichas) y *Cinéfilo/a* (todas).
- [ ] **Fichas del B2 y el C1** a medida que lleguen sus zonas: *understatement*, ironía e *idioms*
      dan para muchas.
- [ ] **Escenas originales «de género»** (desde la zona 4): conversaciones largas escritas por
      nosotros, sin personajes ni tramas reales (un interrogatorio de detective, una cena en una
      casa de época, una oficina de *sitcom*), en el modo conversación.
- [ ] Algunas citas en la rotación de lo del día.
