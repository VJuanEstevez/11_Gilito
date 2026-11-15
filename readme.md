# Gilito

Landing + demo funcional de control de gastos, en español, construida con HTML5 semántico,
CSS nativo (variables, nesting, rem) y JavaScript Vanilla en módulos ESM. Sin frameworks de
estilos ni dependencias en tiempo de ejecución.

## Arranque

```bash
pnpm install
pnpm dev
```

Vite sirve la carpeta `src` en `http://localhost:5173` (puerto fijo) con base `/11_Gilito/`.

## Las 8 utilidades

1. **Registro rápido** — alta de gastos e ingresos con validación y dictado por voz (Web Speech API, `es-ES`).
2. **Categorías y etiquetas** — rubros de serie más categorías propias creadas en un diálogo.
3. **Presupuestos** — límite por categoría con barra de progreso nativa (`<progress>`) y estados: OK, cerca y superado.
4. **Alertas y recordatorios** — avisos al 80 % del límite y de vencimientos próximos, con toasts.
5. **Gastos recurrentes** — altas automáticas por fecha, pausas, registro manual y avance de ciclo.
6. **Gráficos e informes** — SVG a mano (sin librería), KPIs, reparto por categoría, selector de periodo y tabla de datos.
7. **Escaneo de tickets** — lectura de comercio, fecha e importe **simulada en local**; nunca sube la imagen.
8. **Exportación** — CSV con BOM y `;`, libro `.xls` y PDF vía hoja de impresión («Guardar como PDF»).

## Datos

Todo vive en `localStorage` bajo la clave `gilito:state:v1`, con datos de ejemplo sembrados al
abrir la demo y un diálogo de restablecimiento. No hay cuentas, servidores ni analítica.

## Estructura

```
src/
  index.html        Landing y demo (diálogos, sprite de iconos)
  main.js           Orden de arranque
  css/              tokens, base, layout, components, responsive, print
  modules/          store, utils, ui, movements, budgets, alerts, recurring, charts, ocr, export
```

## Accesibilidad

WCAG AA: contraste verificado en la paleta, foco visible en todos los controles, navegación por
teclado (incluidas las listas con scroll), `<dialog>` nativos, regiones `aria-live` para avisos y
respeto a `prefers-reduced-motion`.

## Notas

- El OCR es una demostración local; en producción se ejecutaría en el dispositivo.
- El dictado necesita un navegador con Web Speech API (Chrome, Edge o Safari) y permiso de micrófono.
