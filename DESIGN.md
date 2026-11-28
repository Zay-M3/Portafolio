# Reglas de diseño

> **Un sistema, cero decoración.** Un único elemento visual fuerte (el agujero negro) y una interfaz sobria a su alrededor. Lo único que se mueve es la gravedad.

![Reglas de diseño](docs/images/design-rules.webp)

Este documento es la referencia para cualquier cambio visual en el portafolio. Si algo no encaja en estas reglas, se cambian las reglas primero, aquí, y luego el código.

Todos los tokens viven en un solo sitio: el bloque `@theme` de [`src/index.css`](src/index.css). Tailwind genera las clases a partir de ellos (`bg-ink`, `text-muted`, `text-display`…). **No se escriben colores, tamaños ni fuentes sueltos en los componentes.**

---

## Tipografía

Dos familias y siete tamaños, ni uno más.

| Token (clase)  | Tamaño                  | Peso | Interlineado / tracking | Uso                                     |
| -------------- | ----------------------- | ---- | ----------------------- | --------------------------------------- |
| `text-display` | 48–96 px (`clamp`)      | 300  | 1 / −4 %                | Tu nombre, «Hablemos.», el 404          |
| `text-title`   | 40 px                   | 400  | 1.1 / −2 %              | Títulos de sección                      |
| `text-lead`    | 32 px                   | 300  | 1.35 / −1 %             | Párrafo destacado de «Sobre mí»         |
| `text-item`    | 24 px                   | 400  | 1.3                     | Nombre de proyecto, cargo, email        |
| `text-body`    | 18 px                   | 400  | 1.6                     | Texto de lectura (máx. ~65 caracteres)  |
| `text-small`   | 15 px                   | 400  | 1.6                     | Navegación, descripciones, enlaces      |
| `text-label`   | 12 px, **mono**         | 400  | 1.4 / +8 %, mayúsculas  | Metadatos: «01 — Proyectos», fechas     |

- **Inter** para todo y **JetBrains Mono** solo para metadatos.
- Chino y japonés usan las fuentes del sistema (PingFang, Hiragino, Microsoft YaHei, Yu Gothic, Noto Sans CJK) como respaldo de Inter.
- Pesos: 300 para lo grande y 400 para el resto.

## Color

| Token          | Valor                | Uso                                                          |
| -------------- | -------------------- | ------------------------------------------------------------ |
| `ink`          | `#050505`            | Fondo de toda la página                                      |
| `fg`           | `#EDEAE3`            | Texto principal                                              |
| `muted`        | `#8C887F`            | Texto secundario y metadatos (contraste 5.6:1 sobre `ink`)   |
| `line`         | `fg` al 10 %         | Separadores y bordes de imagen                               |
| `accent`       | `#F0A35E`            | **Solo** hover, foco y el brillo del disco                   |

Un único color de acento, y nunca como relleno de grandes superficies.

## Espacio

- Escala de 8: 8 · 16 · 24 · 32 · 48 · 64 · 96 · 128 px.
- Secciones: 128 px de padding vertical en escritorio y 80 px en móvil.
- Contenido a **1200 px** como máximo, con márgenes de 48 px (20 px en móvil).
- Las listas (proyectos, experiencia) se separan con una línea `line`, no con tarjetas.

## Movimiento

- **Solo la gravedad se mueve.** El agujero negro, el cursor y el polvo son la única animación continua. La interfaz no flota, no pulsa y no rebota.
- **Transiciones de 200 ms, `ease-out`**, y solo de color, opacidad y el desplazamiento de 4 px de la flecha.
- **Respeta `prefers-reduced-motion`**: el agujero negro queda como imagen fija, el polvo deja de moverse, el texto no se mueve con el cursor y la fusión no se activa.
- **Rendimiento:** el shader se pausa fuera de pantalla o con la pestaña oculta y renderiza a menor resolución en móvil.

## Gravedad

La gravedad es el lenguaje de interacción del sitio, así que tiene sus propias reglas.

- **Todo el texto pasa por `GravityText`.** Parte el texto en palabras o letras para que el cursor pueda atraerlas. Los lectores de pantalla reciben el texto completo (`sr-only`) y la copia partida queda oculta (`aria-hidden`).
- **Solo `transform`**: la gravedad nunca cambia el layout.
- **El cursor es un mini agujero negro.** Atrae el texto que tiene a menos de 190 px y el polvo que tiene a menos de 300 px. En el hero, además, curva la luz del fondo.
- **La fusión** (dejar el cursor unos 2 s sobre el agujero negro) sigue la física real: espiral que se acelera, fusión, onda gravitacional, *ringdown* y un agujero negro más grande que atrae la página. Luego se rebobina. La línea de tiempo vive en [`merger.ts`](src/components/space/merger.ts) como función pura del tiempo.
- El temblor de la fusión mueve `header`, `main` y `footer` (`data-quake`). El desbordamiento horizontal se recorta para que no aparezca una barra de scroll.

## Idiomas

- Ningún texto visible se escribe en un componente: todo vive en `src/i18n/<idioma>.ts`.
- `es.ts` es la fuente y define el tipo. Si a otro idioma le falta una clave, el build falla.
- Los datos que no se traducen (enlaces, imágenes, stack, nombres de empresa) viven en [`src/data/profile.ts`](src/data/profile.ts) y se cruzan con las traducciones por `id`.

## Accesibilidad

- El contraste mínimo es 4.5:1. El texto `muted` sobre `ink` da 5.6:1.
- El foco es visible con un contorno de 1 px en `accent`.
- Los `aria-label` también están traducidos: el del agujero negro, el de la navegación y el del selector de idioma.
- El selector de idioma usa `<button aria-pressed>` y cada opción lleva su `lang`.
- Se usan enlaces y botones reales, nunca `div` clicables.

## Componentes

Antes de crear uno nuevo, reutiliza estos:

| Componente         | Para qué                                                            |
| ------------------ | ------------------------------------------------------------------- |
| `Eyebrow`          | Etiqueta mono de metadatos («01 — Proyectos»)                       |
| `GravityText`      | Cualquier texto visible                                             |
| `ProjectRow`       | Fila de proyecto: número, imagen, título, resumen, stack y enlace   |
| `LanguageSwitcher` | Selector de idioma                                                  |
| `BlackHole`        | El agujero negro del hero (WebGL)                                   |
| `DustField`        | El polvo de fondo que responde al cursor                            |

## Prohibido

Degradados en texto o botones · tarjetas con borde y sombra · glow y neón en la interfaz · iconos decorativos · emojis · carruseles · más de un color de acento · contadores inventados («∞ ideas», «5K+ líneas») · animaciones que no sean gravedad.

---

![Home — escritorio](docs/images/home.webp)
