# SayPlay

Aprende inglés británico jugando, en español y desde cero hasta el **C1**. Lecciones cortas,
conversaciones reales, la gramática justa en cada línea, historias, rachas diarias y un cuaderno
de sellos. Se instala como app desde el navegador y funciona sin conexión.

La ruta es un plano del metro de Londres: cada nivel del MCER es una **zona** (de la 1, el A1, a la
5, el C1), cada unidad una **línea** con el nombre y el color de una línea real (Victoria, Central,
Jubilee…; ver `src/data/tube.ts`) y cada lección una **estación**.

> **Estado:** el motor ya está adaptado al inglés (voz `en-GB`, corrección con contracciones y
> ortografía británica, formas verbales, líneas de Londres), pero el contenido sigue siendo el
> andamio en francés heredado de MerciPlay, que se irá sustituyendo línea a línea. El plan está en [ROADMAP.md](ROADMAP.md). Mientras tanto, cada push
> se comprueba y se compila, pero no se publica (ver «Despliegue»).

```bash
npm install
npm run dev      # http://localhost:5175 (también desde el móvil en la misma red)
```

| Comando | Qué hace |
|---|---|
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Build de producción en `dist/` (incluye el service worker) |
| `npm run preview` | Sirve el build para probarlo |
| `npm run typecheck` | Comprueba los tipos |
| `npm run verify` | **Valida el contenido y simula un recorrido completo** |
| `npm run icons` | Regenera los iconos PNG |

## Despliegue

Cada push a `main` comprueba los tipos, ejecuta `verify` y compila
([.github/workflows/deploy.yml](.github/workflows/deploy.yml)). La publicación en GitHub Pages
solo se lanza a mano (**Actions → Despliegue → Run workflow**) hasta que la ruta tenga contenido en
inglés; entonces se vuelve a publicar con cada push. Hay que activar una vez **Settings → Pages →
Source: GitHub Actions**.

## Estructura

```
src/data/         contenido: líneas, guías, historias, curiosidades, redacciones, lo del día, glosario
src/engine/       lógica sin interfaz: generación de ejercicios, corrección, racha, repaso, puntos
src/screens/      pantallas
src/components/   piezas de interfaz y ejercicios
src/services/     voz, reconocimiento, almacenamiento, compartir
scripts/verify.ts validación del contenido
```

El progreso vive en `localStorage` (`sayplay:v1`) y se puede exportar e importar desde el perfil.

React + TypeScript + Vite, sin más dependencias en producción.
