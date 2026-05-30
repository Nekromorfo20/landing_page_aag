---
name: Landing NutriRobles
overview: Construir una landing de una sola página en HTML/CSS/JS vanilla con paleta verde–blanco–naranja, navegación por anclas con scroll suave y animaciones ligeras, secciones con funcionalidades inventadas orientadas a usuarios que buscan hábitos saludables, e imágenes coherentes (SVG propios y/o fotos de stock referenciadas de forma controlada).
todos:
  - id: html-structure
    content: "Crear index.html: header con nav por anclas, 5 secciones + footer, textos NutriRobles en español"
    status: completed
  - id: css-theme
    content: "Crear styles.css: variables verde/blanco/naranja, layout responsive, scroll-margin-top, animaciones y prefers-reduced-motion"
    status: completed
  - id: images-svg
    content: Añadir carpeta images/ con SVG hero, iconos de funciones y decoración acorde a nutrición/recetas
    status: completed
  - id: js-behavior
    content: "Crear script.js: scroll suave con offset, menú móvil, IntersectionObserver para animaciones y nav activo"
    status: completed
isProject: false
---

# Landing NutriRobles (HTML, CSS, JS sin frameworks)

## Contexto

El workspace [`01-landing`](/Users/mvr/Desktop/capacitaciones-y-cursos/udemy/cursor/01-landing) está vacío: se crearán archivos nuevos en la raíz del proyecto (o una carpeta `assets/` opcional para orden).

## Estructura de archivos propuesta

| Archivo | Rol |
|---------|-----|
| [`index.html`](index.html) | Una sola página: `<header>` fijo con nav por anclas, secciones semánticas (`main` > `section`), footer con enlaces ficticios legales/contacto. |
| [`styles.css`](styles.css) | Variables CSS (`--green-*`, `--orange-*`, `--white`, `--text`), tipografía (p. ej. sistema o Google Fonts vía un solo `<link>` si se desea; si se prefiere 100% sin dependencias externas, solo stack del sistema). |
| [`script.js`](script.js) | Scroll suave a anclas, resaltado del ítem de menú según sección visible (Intersection Observer), menú hamburguesa en móvil, animación “al entrar en viewport” para bloques (clase + CSS). |
| [`images/`](images/) | Recursos visuales: **SVG ilustrativos** (hero, iconos de funciones, patrón decorativo) para no depender de red ni licencias ambiguas; opcionalmente 1–2 **imágenes raster** en `images/` si se descargan fotos libres (Unsplash/Pexels) con crédito en el footer o comentario HTML. |

## Paleta y estilo visual

- **Verdes**: fondos suaves (`#f4faf6`, `#e8f5ec`), acentos (`#2d6a4f`, `#52b788`), texto sobre claro en gris verdoso (`#1b4332` o similar).
- **Blanco**: tarjetas, contraste y aire entre bloques.
- **Naranja**: CTAs primarios, badges y pequeños acentos (`#f4a261`, `#e76f51` o variante más “cítrica” `#ff9f1c`) sin saturar; botones y enlaces importantes.

Diseño: mobile-first, `header` sticky con sombra ligera, grid/flex para features y pasos, secciones alternando fondo blanco / verde muy claro para ritmo visual.

## Navegación y scroll animado

- Enlaces del menú: `#inicio`, `#funcionalidades`, `#como-funciona`, `#app`, `#descarga` (nombres ajustables).
- **Scroll suave**: `scroll-behavior: smooth` en `html` como base; en JS, `preventDefault` en clics del nav y `element.scrollIntoView({ behavior: 'smooth', block: 'start' })` para control fino y compensar altura del header fijo (`scroll-margin-top` en cada `section` vía CSS).
- **Animación**: transiciones en hover de botones/tarjetas; al entrar en viewport, añadir clase `.visible` con `opacity`/`transform` (Intersection Observer en `script.js`).

## Contenido: secciones y copy (español)

1. **Hero (#inicio)**: titular “NutriRobles”, subtítulo de valor (nutrición + recetas saludables), dos CTAs (Descargar / Ver funciones), imagen o composición SVG de platos/ingredientes.
2. **Funcionalidades (#funcionalidades)**: 6–8 tarjetas con icono + título + texto corto. Ejemplos alineados con necesidades típicas:
   - Plan semanal de comidas y lista de compra generada desde recetas.
   - Recetas con filtros (tiempo, calorías, restricciones: sin gluten, vegano, etc.).
   - Registro rápido de comidas y contador de macros/hidratación.
   - Información nutricional clara por porción y equivalencias.
   - Modo “batch cooking” / preparación para la semana.
   - Recordatorios y hábitos (agua, verdura, horarios).
   - (Opcional) Integración simulada con wearables o exportar resumen semanal.
3. **Cómo funciona (#como-funciona)**: 3 pasos numerados (perfil → plan/recetas → seguimiento).
4. **Vista app (#app)**: mockup simple con CSS (marco de móvil + capturas SVG o placeholders) para dar sensación de producto sin frameworks.
5. **Descarga (#descarga)**: botones estilo App Store / Google Play (solo estética, enlaces `#` o `javascript:void(0)` con `aria-label` claro de que es demo).

Footer: copyright ficticio, enlaces placeholder, accesibilidad básica (`aria-expanded` en menú móvil, contraste AA en textos principales).

## Imágenes “adecuadas”

- **Prioridad**: SVG en [`images/`](images/) (ilustración hero, iconos de funciones, decoración) — livianos, escalables y sin peticiones externas.
- **Complemento**: si quieres fotorealismo, añadir 1–2 JPG/WebP optimizados en `images/` con atribución en el pie de página (URL de la foto y autor según licencia del proveedor). En la implementación se puede dejar una nota en comentarios HTML para reemplazar por assets locales concretos.

## JavaScript (alcance mínimo y claro)

- Toggle menú móvil.
- Navegación por anclas con offset por header.
- `IntersectionObserver` para: (a) animaciones de entrada, (b) estado activo en el nav.
- Sin dependencias npm; sin bundler.

## Accesibilidad y rendimiento

- `prefers-reduced-motion`: respetar en CSS (reducir o desactivar animaciones).
- Imágenes con `width`/`height` o `aspect-ratio` para evitar CLS; `alt` descriptivos en todo lo no decorativo.

## Diagrama de flujo de la página

```mermaid
flowchart TB
  subgraph page [index.html]
    H[Header sticky + nav anclas]
    S1[Hero inicio]
    S2[Funcionalidades]
    S3[Como funciona]
    S4[Vista app mockup]
    S5[CTA descarga]
    F[Footer]
  end
  H --> S1
  S1 --> S2
  S2 --> S3
  S3 --> S4
  S4 --> S5
  S5 --> F
```

## Orden de implementación sugerido

1. Maquetar `index.html` con todas las secciones y textos en español.
2. Definir tokens de color y layout en `styles.css`; sticky header y `scroll-margin-top`.
3. Añadir SVGs en `images/` e integrarlos en hero y tarjetas.
4. Implementar `script.js` (menú, scroll, observer, reduced motion).
5. Revisar en viewport móvil y escritorio; ajustar espaciados y contraste.

No se requieren frameworks, build tools ni `package.json` salvo que más adelante quieras un servidor local simple (`npx serve`); abrir `index.html` directamente en el navegador será suficiente para validar.
