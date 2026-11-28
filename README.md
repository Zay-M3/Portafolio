# Oscar Estrada — portafolio

Portafolio de desarrollador full stack construido alrededor de un **agujero negro trazado en tiempo real**. Tu cursor también es un agujero negro: curva la luz, atrae las letras y, si lo dejas el tiempo suficiente, se fusiona con el grande.

**[oscardavid.dev](https://www.oscardavid.dev)**

![Hero con el agujero negro y el cursor como mini agujero negro](docs/images/hero.webp)

## Qué tiene

- **Un agujero negro de verdad.** Cada píxel traza un rayo de luz que se curva alrededor de un agujero negro de Schwarzschild. Por eso la parte de atrás del disco de acreción se ve por encima y por debajo de la sombra, como en *Interstellar*. Incluye polvo, partículas y *beaming* relativista: el lado que se acerca brilla más.
- **Tu cursor tiene gravedad.** En el hero es una lente que curva las estrellas y el disco. En toda la página atrae el texto letra a letra y el polvo cae en espiral hacia él.
- **Fusión de agujeros negros.** Deja el cursor unos 2 segundos sobre el agujero negro.
- **Cinco idiomas:** español, English, català, 中文 y 日本語.
- **Minimalista:** dos fuentes, cinco colores, siete tamaños de texto. Las reglas están en **[DESIGN.md](DESIGN.md)**.

## La fusión

Inspirada en cómo se fusionan dos agujeros negros reales, como en el evento que detectó LIGO en 2015:

1. **Espiral:** tu mini agujero negro orbita al grande cada vez más cerca y más rápido, y se encoge mientras lo consume. El espacio se comprime y estira por las ondas gravitacionales.
2. **Fusión:** destello, el agujero negro estalla hasta un tamaño mayor y una **onda gravitacional** recorre la página. Todo el portafolio tiembla.
3. **Después:** el agujero negro, ahora más pesado, atrae tu nombre, el menú y los textos, que tiemblan.
4. **Rebobinado:** a los 5 segundos todo se rebobina hasta el estado inicial.

![Espiral, fusión y agujero negro resultante](docs/images/merger.webp)

## Proyectos e idiomas

![Lista de proyectos con el cursor atrayendo el texto](docs/images/projects.webp)

El idioma se elige así: primero `?lang=` en la URL, luego la última elección del visitante, luego el idioma de su navegador y, por defecto, español. Se pueden compartir enlaces directos: [`?lang=en`](https://www.oscardavid.dev/?lang=en), [`?lang=ca`](https://www.oscardavid.dev/?lang=ca), [`?lang=zh`](https://www.oscardavid.dev/?lang=zh) y [`?lang=ja`](https://www.oscardavid.dev/?lang=ja).

![El hero en inglés, catalán, chino y japonés](docs/images/languages.webp)

<p align="center"><img src="docs/images/mobile.webp" alt="Versión móvil: hero y proyectos" width="420"></p>

## Stack

- **React 19** + **TypeScript** + **Vite 6**
- **Tailwind CSS 4**, con los tokens de diseño en `@theme`
- **WebGL** (GLSL a mano, sin librerías) para el agujero negro y **Canvas 2D** para el polvo
- **React Router 7**
- Desplegado en **Vercel**

## Estructura

```
src/
├── components/
│   ├── space/        # BlackHole + shader, DustField, GravityText, merger.ts (la fusión)
│   ├── sections/     # Hero, Projects, Experience, About, Contact
│   └── ui/           # Eyebrow, ProjectRow, LanguageSwitcher
├── data/profile.ts   # Proyectos, experiencia, stack y enlaces (lo que no se traduce)
├── hooks/            # usePointer, useGravityField, useMerger, useReducedMotion
├── i18n/             # es (fuente), en, ca, zh, ja + LanguageProvider
├── layout/           # AppLayout, Header, Footer
└── index.css         # Tokens de diseño (@theme)
```

## Desarrollo

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

Para revisar los tipos (el proyecto no incluye TypeScript como dependencia):

```bash
npx -p typescript tsc --noEmit
```

### Añadir un proyecto

1. Añade su imagen (WebP, ~960 px de ancho) en `src/assets/projects/`.
2. Añade el proyecto en `PROJECTS`, dentro de `src/data/profile.ts`, con un `id` nuevo.
3. Añade su descripción con ese mismo `id` en `projects.items` de **cada** archivo de `src/i18n/`. TypeScript avisa si falta alguno.

### Añadir un idioma

1. Crea `src/i18n/<código>.ts` exportando un `Dictionary`. Copia `es.ts` como punto de partida.
2. Regístralo en `CATALOGUES` y `LOCALE_CHOICES`, en `src/i18n/locales.ts`.

## Despliegue

Vercel despliega automáticamente: cada pull request genera una vista previa y cada merge a `main` publica en producción.

## Contacto

- **Email:** oscardavidestradabetancourth@gmail.com
- **LinkedIn:** [oscar-david-e-491732331](https://www.linkedin.com/in/oscar-david-e-491732331/)
- **GitHub:** [Zay-M3](https://github.com/Zay-M3)

## Licencia

[MIT](LICENSE)
