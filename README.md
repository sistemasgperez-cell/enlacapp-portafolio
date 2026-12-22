# EnlacApp · Portafolio Interactivo

Portafolio web interactivo de **EnlacApp** (*"Soluciones que se adaptan a tu forma exacta de trabajar"*), construido con HTML5, CSS3 y JavaScript ES Modules sin dependencias externas ni pasos de compilación.

## Estructura del proyecto

- `index.html` — Estructura principal del portafolio.
- `styles.css` — Sistema de diseño basado en la paleta oficial de `SITE_CONFIG.theme`.
- `app.js` — Renderizado dinámico, vista previa de simuladores y botones **"Realizar demo"**.
- `demo.html`, `demo.css`, `demo.js` — Página expandida de demos interactivas en memoria (formularios reales + gráficos SVG y análisis en vivo, sin guardar en base de datos).
- `data/branches.js` — Configuración global (`SITE_CONFIG`) y las 5 ramas (`AUTOMATION_BRANCHES`).
- `assets/logo-enlacapp.png` — Logotipo oficial de EnlacApp recortado con fondo transparente.
- `assets/logo-enlacapp-mockup.jpg` — Imagen original de referencia subida.
- `server.mjs` — Servidor local ligero sin dependencias (`node server.mjs`).

## Cómo previsualizar localmente

```bash
node server.mjs
```

Luego abre `http://127.0.0.1:4173` en tu navegador.

## Cómo actualizar imágenes o videos (Cloudinary)

En `data/branches.js`, dentro de cualquiera de las 5 ramas:
1. Sube tu imagen o video a Cloudinary.
2. Cambia `mediaType` de `"none"` a `"image"` o `"video"`.
3. Pega el enlace seguro (`https://...`) en `mediaUrl`.

El portafolio mostrará automáticamente un selector **"Demo interactiva / Vista real"** en esa rama.

## Cómo usar tu propio PNG de logotipo

Coloca tu archivo en `assets/logo-enlacapp.png` y actualiza `logoPath` en `data/branches.js` a `"./assets/logo-enlacapp.png"`.
