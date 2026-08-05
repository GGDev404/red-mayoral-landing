# Handoff: Landing Page — Red Mayoral

## Overview
Landing de marketing para Red Mayoral, sistema de monitoreo de hato (ranchos ganaderos en Latinoamérica). Objetivo: captar leads vía formulario de "solicitar demo". Audiencia: dueños de rancho y administradores de operaciones ganaderas grandes.

## About the Design Files
`Landing.html` es una **referencia de diseño en HTML/CSS/JS vanilla** — no es código de producción para copiar tal cual. La tarea es **recrear esta landing en el stack real del proyecto** (Next.js, Astro, WordPress, lo que ya use el equipo de marketing) manteniendo measurements, tipografía y tokens exactos.

## Fidelity
**Alta fidelidad (hifi).** Colores, tipografía, espaciados y layout están definidos con precisión y deben recrearse tal cual. Los textos (copy) son finales, no placeholder.

## Screens / Views — Secciones (una sola página, scroll vertical)

1. **Nav** (sticky, blur backdrop): logo + wordmark a la izquierda, 3 links de ancla al centro (Producto/Cómo funciona/Contacto — ocultos en mobile <900px), botones "Ver demo" (ghost) + "Solicitar acceso" (primary) a la derecha. Altura 72px.

2. **Hero** (padding 76px/96px verticales): grid 2 columnas (1fr/1fr, gap 56px). Izquierda: eyebrow pill con dot verde pulso, H1 serif 58px ("Sabe dónde está tu hato, *siempre.*" — la palabra final en verde selva), lede 18px máx 480px, dos CTAs, fila de 3 métricas de prueba social. Derecha: `<image-slot>` full-bleed rect (aspect 4/3.1, radius 16px) con foto de rancho, más una tarjeta flotante ("badge") de alerta en la esquina inferior con icono + texto.

3. **Problema/Solución** (fondo `--paper-2`, bordes top/bottom): grid 2 columnas de tarjetas comparativas. Cada tarjeta tiene una foto 16:10 arriba (`image-slot`), luego 4 bullets con check/cross. Tarjeta izquierda ("Sin Red Mayoral") fondo claro; derecha ("Con Red Mayoral") fondo verde selva sólido, texto claro.

4. **Características** (`#caracteristicas`): grid de 6 tarjetas (3 columnas × 2 filas), cada una con icono en caja 44px, título serif 18px, descripción 13.5px. Iconos: dashboard, alerta, antena/red, gota (funciona sin internet), reloj (bitácora), mapa (zonas).

5. **Cómo funciona** (`#como-funciona`, fondo `--paper-2`): 3 pasos en fila horizontal conectados por una línea punteada. Cada paso: círculo numerado (54px, verde selva, borde 4px color de fondo de sección), título, descripción, y una foto 16:10 debajo (`image-slot`).

6. **CTA final + formulario** (`#contacto`): tarjeta grande verde selva con esquina decorativa (blur radial color arena), grid 2 columnas: copy a la izquierda, formulario en tarjeta blanca a la derecha (nombre, rancho, WhatsApp, cabezas de ganado aprox., botón enviar). Al enviar (JS actual: sólo preventDefault) se muestra un estado de confirmación con check verde — reemplazar por submit real a backend/CRM.

7. **Footer**: logo pequeño + copyright a la izquierda, 4 links de ancla a la derecha. Border-top sutil.

## Interactions & Behavior
- Scroll suave (`scroll-behavior: smooth`) para los anchors del nav.
- Nav es `position: sticky` con blur de fondo al hacer scroll.
- El formulario de contacto actualmente sólo simula envío en el cliente (oculta campos, muestra confirmación) — **debe conectarse a un endpoint real o CRM** (HubSpot, Airtable, backend propio) al recrear.
- Responsive: por debajo de 900px, todos los grids de 2/3 columnas colapsan a 1 columna; los links de nav se ocultan (recomendable añadir un menú hamburguesa al recrear — el prototipo no lo implementa).
- Los `<image-slot>` son placeholders de desarrollo (drag-and-drop) — en producción deben sustituirse por `<img>` reales optimizados (WebP/AVIF, `srcset`, lazy loading).

## State Management
Página estática, sin estado más allá del formulario. Al recrear con un framework: el único estado real necesario es el del formulario de contacto (campos + estado de envío/éxito/error).

## Design Tokens
Comparte el mismo sistema de `styles.css` que el resto del producto Red Mayoral — ver ese archivo para todos los tokens. Resumen rápido:

**Colores**: `--paper #ECE6D8` (fondo), `--paper-2 #E2DBC9`, `--paper-4 #C3B89F` (bordes), `--ink #1A1612` (texto), `--selva #1F3A2E` (primario/CTA), `--selva-2 #2C5141`, `--cuero #5C3A1E` (acento secundario), `--arena #C8A24B` (detalle decorativo), `--pasto #4F7A2E`/`--pasto-bg #DCE5C7` (éxito), `--oxido #8E2A1B`/`--oxido-bg #ECC9C0` (alerta/cruz).

**Tipografía**: Fraunces 600 (serif, títulos — H1 58px, H2 34px sección CTA, H3 tarjetas 18-22px), Geist (sans, UI/cuerpo — 13.5-18px), Geist Mono (no usado en esta landing, reservado para datos de producto).

**Radios**: 9-16px en tarjetas/fotos, 999px en pills.

**Sombras**: `--shadow-1`/`--shadow-2` (secas, ver `styles.css`).

**Espaciado de secciones**: 76-100px de padding vertical entre secciones; `.wrap` con `max-width: 1180px`, padding horizontal 32px.

## Assets
- **Logo**: SVG inline (silueta de cencerro + nodo de red), reutilizado del producto — ver código en `Landing.html` dentro del `<nav>` y `<footer>`.
- **Iconos**: SVGs stroke-based (1.75px) dibujados inline, mismo set que `brand.jsx` del producto — dashboard, alerta, antena, gota, reloj, mapa.
- **Fotos**: NINGUNA foto real incluida — son 6 `<image-slot>` (hero, 2 en comparativa, 3 en "cómo funciona") con placeholders indicando qué tipo de foto libre buscar (Unsplash/Pexels). El desarrollador debe reemplazar estos slots por fotografías reales con licencia adecuada antes de publicar.
- **Tipografías**: Fraunces + Geist + Geist Mono vía Google Fonts (mismo `@import` que `styles.css`).

## Files
- `Landing.html` — página completa (HTML + CSS inline + JS vanilla mínimo)
- `styles.css` — design tokens y clases de utilidad compartidas con el producto (botones, inputs, tipografía)

## Prompt sugerido para tu agente de código

> "Aquí tienes el diseño de referencia de la landing page de Red Mayoral (`design_handoff_landing/`). Lee el README.md completo primero — ahí están todas las medidas, tokens y comportamiento esperado. Recrea esta landing en [tu stack: ej. Next.js + Tailwind], sección por sección en el orden del README (Nav → Hero → Problema/Solución → Características → Cómo funciona → CTA/Formulario → Footer). Usa los tokens de color y tipografía exactos listados ahí. Conecta el formulario de contacto a [tu backend/CRM real] en vez del preventDefault simulado del prototipo. Los `<image-slot>` son placeholders — sustitúyelos por imágenes reales optimizadas, respetando el tipo de foto sugerido en cada placeholder."
