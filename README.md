# Portfolio de Gerónimo Méndez

Usá Node.js 24 y ejecutá `npm ci` y `npm run dev`. Para producción, configurá `SITE_URL` con el origen HTTPS del portfolio antes de ejecutar `npm run build` y `npm start`. En Vercel se usa el dominio de producción si está disponible.

- `app/` contiene la página, los metadatos y los estilos.
- `components/` reúne la navegación, el selector de tema, el botón de copia y la galería con filtros y diálogos.
- `data/portfolio.ts` contiene los datos editables. Agregá tecnologías en el arreglo `stack` de cada proyecto. Para reemplazar una maqueta, guardá la captura en `public/` y agregá al proyecto la propiedad `image: "/captura.webp"`. Se recomienda una proporción de 1,8 a 1.
- `public/cv-geronimo-mendez.pdf` es un documento estático. Reemplazalo al actualizar tu experiencia.
- `tests/portfolio.mjs` prueba el sitio con Playwright. Con el servidor en el puerto 3000, ejecutá `npx playwright install chromium` y `node tests/portfolio.mjs`. Si ya tenés Chromium, podés indicar su ejecutable con `CHROMIUM_PATH`.

Antes de publicar, ejecutá `npm run lint`, `npm run typecheck` y `npm run build`.

## GitHub Pages

[Ver portfolio](https://geromendez199.github.io/mi-portfolio/). El código está en main. Para actualizar el sitio, ejecutá `npm run build:pages` y publicá el contenido de `out/`, incluido `.nojekyll`, en la raíz de la rama gh-pages.
