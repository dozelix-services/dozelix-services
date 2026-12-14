# Identidad de marca — dozelix Services

Fecha: 2026-12-14 · Responsable de uso: todo el frontend y perfiles públicos
de la empresa. Esta guía formaliza lo que ya vive en `public/brand/` y
los tokens de `src/css/main.css`.

## Concepto

**La «D» mayúscula + el símbolo de terminal «>_».** Dos gestos en uno:

- La **D mayúscula** como banda cerrada (vástago vertical a la izquierda +
  cuenco circular a la derecha) = la inicial de dozelix. El contorno tinta
  que la bordea es parte de la marca, no un adorno agregado.
- El **«>_' verde** dentro de la contraforma = el prompt de terminal: la
  empresa vende presencia web y tecnología.
- Cero gradientes, cero brillo/glow, cero glassmorphism en la marca. La
  identidad es plana porque el sitio también lo es (ver
  `docs/diseno-anti-slop.md`).

Origen (2026-12-14): imagen generada con Gemini (PNG 1024×1024 transparente,
guardada fuera del repo) y vectorizada a partir de esa imagen. La geometría
y los colores del SVG vectorizado se conservaron; aquí solo se normalizó el
formato (atributos de presentación en vez de `<style>`) y se recortó el
`viewBox` al contenido. Reemplaza a la marca anterior —cuadrado azul rey con
«d» minúscula y punto jade— vigente hasta el 2026-12-13.

Construcción (grilla original 1000×1000):

- «D» con fill-rule evenodd: contorno exterior `M270 195H515C710 195 835
  315 835 500C835 685 710 805 515 805H270Z` menos contraforma `M355
  275V725H510C660 725 745 635 745 500C745 365 660 275 510 275Z` (banda
  ≈80–90 unidades), trazo tinta 8 con esquinas redondeadas.
- «>»: path cerrado con extremos redondeados y vértice a la derecha, trazo
  tinta 10. «_»: rectángulo 165×52, radio 26, mismo trazo.
- `viewBox` final de los archivos: `251 176 603 648` — el contenido
  (x 270–835, y 195–805) más su trazo y 15 unidades de aire por lado.

## Archivos (`public/brand/`)

| Archivo | Uso |
|---|---|
| `mark.svg` | Marca principal, fondo transparente. Fondos claros. |
| `mark-reversed.svg` | Marca para fondos oscuros: contorno papel en vez de tinta. |
| `mark-ink.svg` | Marca en tinta («D» tinta, «>_' jade) para fondos claros cuando el azul compite con otro elemento. |
| `logo.svg` | Lockup horizontal para fondos claros (documentos, presentaciones). |
| `logo-reversed.svg` | Lockup horizontal para fondos oscuros. |
| `mark-512.png` | Avatar de la organización en GitHub y redes (subir manual). PNG generado desde `mark.svg`. |
| `cover.svg` / `cover.png` | Imagen de portada 1200×630 (marca + lockup + rubro). El PNG es la copia raster de `cover.svg` para perfiles y tarjetas sociales; editar el SVG y regenerar el PNG. |

En la web la navbar y el footer combinan la marca gráfica con el lockup
tipográfico «dozelix Services» (2026-12-14; revierte la decisión del
2026-12-13 de usar solo el lockup tipográfico). El favicon
(`public/favicon.svg` + PNGs generados con `rsvg-convert` desde ese SVG)
es la misma marca.

## Color

Colores de la marca **gráfica** (extraídos de la imagen de Gemini;
familias H224 azul y H164 jade, sin ser idénticos a los tokens del sitio):

| Rol | HEX |
|---|---|
| Azul de la «D» | `#6475CE` |
| Verde del «>_' | `#45B890` |
| Contorno | `#13182A` (papel `#F2F3F8` en la variante reversed) |

Tokens del sitio (`src/css/main.css`) y su HEX equivalente —texto y UI—:

| Rol | Token | HEX |
|---|---|---|
| Azul rey (marca) | `--color-primary` | `#2455DB` |
| Azul rey fuerte (texto) | `--color-primary-strong` | `#1A3FA2` |
| Jade (punto y acentos) | derivado de `--color-secondary` | `#35C9A7` |
| Jade texto | `--color-secondary-strong` | `#2F6A5A` |
| Tinta | `--color-foreground` | `#191E29` |
| Papel | `--color-background` | `#F2F3F8` |
| Superficie | `--color-card` | `#E8EBF3` |
| Borde | `--color-border` | `#D0D4DD` |

Los colores de la marca gráfica son solo para la marca: el texto siempre
desde tokens con contraste AA verificado por `theme-contrast.test.ts`.
Regla: texto siempre desde tokens; nunca `#6475CE` ni `#45B890` en texto.

## Tipografía

- Sans del sistema (`system-ui…`), peso 800 en titulares de marca, 700 en
  lockup; monoespaciada del sistema solo para datos (SKU, plazos, stack).
  Cero webfonts: descarga cero, coherente con el hardware modesto.
- Lockup: «dozelix» en tinta + «Services» en jade de texto, minúsculas,
  tracking −0.5.

## Iconografía

- **UI**: iconos de línea Lucide, trazo 2px, grilla 24. Solo cuando
  identifican algo real (canales de contacto, categorías, acciones).
- **Tecnología**: nombres en texto, sin logos de marca (2026-12-13).
- **Prohibido**: gradientes, sombras de color, glow, glassmorphism,
  emojis como iconos, iconos-c cliché decorativos (Sparkles y similares)
  y cualquier contorno o sombra agregados sobre la marca (el contorno
  tinta de la «D» y del «>_' es parte de su construcción).

## Tamaños y espacio libre

- Marca digital mínima en pantalla: **24px** de alto (navbar: 28px; el
  detalle «>_' deja de distinguirse por debajo de eso).
- Favicon 16px: se lee la silueta de la «D»; el «>_' se funde en el trazo.
  Es el mínimo aceptable solo para favicon.
- Lockup mínimo: **96px** de ancho en pantalla; en print, 25mm.
- Espacio libre: el `viewBox` ya trae 15 unidades de aire (≈2,5% del alto)
  por lado; no acercar otros elementos a menos de otros 15 unidades
  equivalentes.
- No rotar, no estirar, no recolorear fuera de esta paleta, no agregar
  sombras ni contornos nuevos a la marca.

## Voz de marca

Habla la **empresa** (tienda SpA), nunca una persona:

- Plurales de empresa: «creamos», «respondemos», «entregamos».
- Copy concreto: plazo, pago y entregables; cero entusiasmo vacío.
- Nada de currículum: sin «habilidades de», sin «rol de», sin primera
  persona singular. Ver barrido persona→empresa en `docs/diseno-anti-slop.md`.

## Aplicaciones

- **Web**: navbar/footer con `BrandMark` (el mismo SVG inline; el contorno
  sigue `--color-foreground` para adaptarse al tema claro/oscuro) junto al
  lockup tipográfico, OG con la marca en SVG inline, favicon + manifest
  con la marca en PNG.
- **Imagen de portada**: `cover.png` (1200×630) para perfiles y tarjetas
  sociales; el SVG editable es `cover.svg`.
- **GitHub org**: subir `mark-512.png` como avatar desde la configuración
  de la organización (la API no permite avatar por API).
- **Documentos**: `logo.svg` sobre papel; `logo-reversed.svg` sobre tinta
  o azul rey oscuro.
