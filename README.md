# Hoja de vida web — Maira Alejandra Portela Barrios

Sitio estático de una abogada de Valledupar (Colombia), construido con
**Vite + TypeScript + Tailwind CSS 3 + anime.js**. Se publica en Vercel.

## Desarrollo

```powershell
npm install
npm run dev        # servidor local
npm run typecheck  # tsc --noEmit (strict, sin any)
npm run build      # typecheck + build de producción (dist/)
npm run preview    # previsualiza el build
```

## Estructura

- `index.html` — HTML semántico; el contenido se ve aunque JS falle.
- `src/main.ts` — punto de entrada; importa estilos y arranca los módulos.
- `src/styles/` — `main.css` (directivas + imports), `base.css` (variables,
  tipografía, focus-visible), `components.css` (`.card`, `.chip`, `.h2`,
  `.date` con `@apply`) y `print.css` (versión para imprimir/PDF).
- `src/animations/` — hero (nombre letra por letra), reveal al scroll,
  contadores, blobs flotantes, línea de tiempo y barra de progreso.
- `src/ui/` — navegación (enlace activo + menú móvil), spotlight, tilt 3D
  y botones magnéticos.
- `src/utils/motion.ts` — `prefersReducedMotion()` y helpers tipados.
- `public/` — `foto.jpg`, `favicon.svg`, `og-image.jpg`.

Todas las animaciones se apagan con `prefers-reduced-motion: reduce` y el
contenido queda visible. El botón «Guardar como PDF» usa `window.print()`
con `print.css`.
