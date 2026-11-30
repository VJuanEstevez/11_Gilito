# Gilito

Dashboard funcional de control de gastos, en español, construido con HTML5 semántico,
CSS nativo (variables, nesting, rem) y JavaScript Vanilla en módulos ESM. La navegación usa un
Navigation Drawer con transiciones de vista nativas (View Transitions API, con degradación
graciosa) y cada vista ocupa exactamente el alto del viewport. Sin frameworks de estilos ni
dependencias en tiempo de ejecución.

## Arranque

```bash
pnpm install
pnpm dev
```

Vite sirve la carpeta `src` en `http://localhost:5173/11_Gilito/` (base `/11_Gilito/`, despliegue en GitHub Pages bajo subruta). Para probar la PWA: `pnpm build && pnpm exec vite preview`.

## Las 8 utilidades

1. **Registro rápido** — sección Registro con alta de gastos e ingresos, validación y dictado por voz (Web Speech API, `es-ES`).
2. **Categorías y etiquetas** — rubros de serie más categorías propias creadas en un diálogo.
3. **Presupuestos** — límite por categoría con barra de progreso nativa (`<progress>`) y estados: OK, cerca y superado.
4. **Alertas y recordatorios** — avisos al 80 % del límite y de vencimientos próximos, con toasts.
5. **Gastos recurrentes** — altas automáticas por fecha, pausas, registro manual y avance de ciclo.
6. **Gráficos e informes** — SVG a mano (sin librería), KPIs, reparto por categoría, selector de periodo y tabla de datos.
7. **Escaneo de tickets** — lectura de comercio, fecha e importe **simulada en local**; nunca sube la imagen.
8. **Exportación** — CSV con BOM y `;`, libro `.xls` y PDF vía hoja de impresión («Guardar como PDF»).

## Datos

Todo vive en `localStorage` bajo la clave `gilito:state:v2`. No hay datos de ejemplo: la app
arranca con las categorías base y sin movimientos, presupuestos ni recurrentes. Desde
**Ajustes** (en el cajón de navegación) se configura el umbral de avisos y se pueden borrar
todos los datos guardados. No hay cuentas, servidores ni analítica.

## PWA

Instalable en Android (Chrome) y iOS (Safari, «Añadir a pantalla de inicio») y funcional sin red
tras la primera carga. Sin librerías: `manifest.webmanifest`, `sw.js` (App Shell precacheado,
navegación *Network First*, assets locales *Cache First* y recursos externos *Stale-While-Revalidate*)
y registro del service worker desde `main.js`. Las rutas PWA son relativas al scope, válidas tanto
en `/11_Gilito/` como en la raíz. Si cambias el nombre de los archivos del App Shell, sube la
versión de `CACHE_NAME` en `sw.js`.

## Estructura

```
src/
  index.html        Dashboard (drawer, vistas, diálogos, sprite de iconos)
  main.js           Orden de arranque y registro del service worker
  css/              tokens, base, layout, dashboard, transiciones, panels, componentes, ajustes, responsive, print
  modules/          store, utils, ui, navigation, movements, budgets, alerts, recurring, charts, ocr, export, settings, pwa
  public/           manifest.webmanifest, sw.js, icons/ (PWA)
```

## Accesibilidad

WCAG AA: contraste verificado en la paleta, foco visible en todos los controles, navegación por
teclado (incluidas las listas con scroll), `<dialog>` nativos, regiones `aria-live` para avisos y
respeto a `prefers-reduced-motion`.

## Notas

- El OCR es una demostración local; en producción se ejecutaría en el dispositivo.
- El dictado necesita un navegador con Web Speech API (Chrome, Edge o Safari) y permiso de micrófono.
