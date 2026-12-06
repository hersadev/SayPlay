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

El andamio en francés siguió en pie hasta la fase 2, que lo retiró. Las redacciones conservan en
`verify` los largos del DELF hasta que lleguen las de Cambridge (fase 4).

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

## Fase 4 · Zona 3 (B1): Elizabeth line, DLR y Overground

| Línea | Gramática |
|---|---|
| Elizabeth | *present perfect* (*ever/never, already/yet/just*) |
| DLR | *for/since*, *present perfect continuous* |
| Lioness | contar historias: *past continuous*, *past perfect* |
| Mildmay | condicionales 1 y 2, *unless* |
| Windrush | **phrasal verbs** del día a día |
| Weaver | *must / mustn't / don't have to* |
| Suffragette | pasiva y estilo indirecto básico |
| Liberty | opinar; relativos especificativos |

Además: redacciones del PET (correo y artículo de unas 100 palabras) y los **falsos amigos**
(*actually*, *embarrassed*, *sensible*, *carpet*, *library*).

## Fase 5 · Zona 4 (B2): trenes que salen de Londres

Líneas con el nombre de su destino (Oxford, Brighton, Bath, Manchester, Edinburgh…).

- *used to / be used to / get used to*; relativos explicativos.
- Condicional 3, *wish / if only*.
- Deducción en pasado (*must have*, *can't have*).
- Causativa (*have something done*), registro formal y reclamaciones.
- Conectores (*although*, *despite*, *whereas*).
- *Reporting verbs* (*deny*, *suggest* + *-ing*).
- *Future continuous* y *future perfect*.

**Ejercicios nuevos** con el formato del First: transformaciones con palabra dada (*key word
transformation*), formación de palabras, *open cloze* y corrección de errores típicos del
hispanohablante (*people is*, *I have 20 years*, *depend of*).

Además: ensayos del First (140–190 palabras) y una línea final de simulacro.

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
