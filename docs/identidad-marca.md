# Identidad de marca — Dozelix services

Fecha: 2026-12-14 · Revisión de estilo: 2026-12-15 (ticket 0003) ·
Giro a marca personal: 2026-12-18 (ticket 0006) ·
Responsable de uso: todo el frontend y perfiles públicos de la marca personal.
Esta guía formaliza lo que ya vive en `public/brand/` y los tokens de
`src/css/main.css`. La revisión 2026-12-15 aplica en todo el sistema el
estilo «terminal geométrico marino» (azul marino profundo + verde azulado
oscuro + contorno gris medio, tipografía Space Grotesk/Inter/JetBrains
Mono) y reemplaza tipografía del sistema, paleta azul rey/jade/ámbar y
contorno tinta de las secciones afectadas.

## Concepto

**La «D» mayúscula + el símbolo de terminal «>_».** Dos gestos en uno:

- La **D mayúscula** como banda cerrada (vástago vertical a la izquierda +
  cuenco circular a la derecha) = la inicial de dozelix. El borde blanco uniforme
  que la bordea (capas del logo vectorizado) es parte de la marca,
  no un adorno agregado.
- El **«>_' verde azulado oscuro** dentro de la contraforma = el prompt de
  terminal: Samuel vende presencia web y tecnología.
- Cero gradientes, cero brillo/glow, cero glassmorphism en la marca. La
  identidad es plana porque el sitio también lo es (ver
  `docs/diseno-anti-slop.md`).

Origen (2026-12-14): imagen generada con Gemini (PNG 1024×1024 transparente,
guardada fuera del repo) y vectorizada a partir de esa imagen. La geometría
y los colores del SVG vectorizado se conservaron; aquí solo se normalizó el
formato (atributos de presentación en vez de `<style>`) y se recortó el
`viewBox` al contenido. Reemplaza a la marca anterior —cuadrado azul rey con
«d» minúscula y punto jade— vigente hasta el 2026-12-13. El 2026-12-15
los rellenos vectorizados se recolorean a la paleta marina de la imagen
de referencia original (azul marino y verde azulado oscuros, borde
blanco), y la geometría se reemplaza por la del logo vectorizado
adjunto por Samuel ese mismo día (`logo-d.svg`: capas de contorno y
relleno en grilla 1024, D ochavada, «>» y «_» en paralelogramo; se
integra sin su metadata C2PA). Los PNG se regeneran desde los SVG.

Construcción (geometría en grilla 1024 del logo vectorizado):

- «D» en dos capas con fill-rule evenodd: contorno exterior `M156 90H609.5
  L820 190L945 392.5V632.5L820 835L609.5 935H156Z` menos contraforma
  `M293 228H522.8A284.5 284.5 0 0 1 522.8 797H293Z`; la capa azul va
  inset ≈16,5 unidades respecto del contorno (ese inset *es* el borde,
  no un stroke).
- «>»: dos capas en paralelogramo angular (contorno
  `M176.2 316.5L350.9 512.5L176.2 708.5H312.4L487.1 512.5L312.4 316.5Z` y
  relleno inset; el borde de ambas capas es blanco `#FFFFFF`). «_»: dos capas romboidales inclinadas (`M427.1 608.5
  L357.6 710.5H584.3L655.3 608.5Z` y relleno), sin radios.
- `viewBox` recortado de los archivos: `141 75 819 875` — el contenido
  (x 156–945, y 90–935) más 15 unidades de aire por lado.

## Archivos (`public/brand/`)

| Archivo | Uso |
|---|---|
| `mark.svg` | Marca principal, fondo transparente. Fondos claros. |
| `mark-reversed.svg` | Marca para fondos oscuros: borde blanco y rellenos con la inversión dark de la paleta. |
| `mark-ink.svg` | Marca en tinta («D» tinta, «>_' verde azulado) para fondos claros cuando el azul compite con otro elemento. |
| `logo.svg` | Lockup horizontal para fondos claros (documentos, presentaciones). |
| `logo-reversed.svg` | Lockup horizontal para fondos oscuros. |
| `mark-512.png` | Avatar de la organización en GitHub y redes (subir manual). PNG generado desde `mark.svg`. |
| `cover.svg` / `cover.png` | Imagen de portada 1200×630 (marca + lockup + rubro). El PNG es la copia raster de `cover.svg` para perfiles y tarjetas sociales; editar el SVG y regenerar el PNG. |

En la web la navbar lleva la marca gráfica junto al wordmark
«Dozelix services» visible, y el footer lleva solo el wordmark en texto,
sin logo (pedido de Samuel, 2026-12-15; reemplaza el esquema solo-marca
de ese mismo día). El favicon
(`public/favicon.svg` + PNGs generados con `rsvg-convert` desde ese SVG,
marca centrada sin estirar en lienzo cuadrado; `.ico` 16/32/48)
es la misma marca. Las URLs de íconos van versionadas (`?v=2` desde
2026-12-15) en metadata y manifest: la caché de favicon del navegador no
se invalida sola tras un cambio de marca.

## Color

Colores de la marca **gráfica** sobre fondos claros (muestreo de la
imagen de referencia original, ticket 0003; familias H222 azul marino y
H189 verde azulado). Coinciden con los tokens `*-strong` del sitio:

| Rol | HEX |
|---|---|
| Azul marino de la «D» | `#0F265C` |
| Verde azulado del «>_' | `#124F59` |
| Contorno (capas borde) | `#FFFFFF` en todas las variantes, tal cual el logo vectorizado |

En la variante reversed (fondos oscuros) los rellenos usan la inversión
dark de la paleta: `#6C93EF` para la «D» y `#5CC4D6` para el «>_'.

Tokens del sitio (`src/css/main.css`) y su HEX equivalente —texto y UI—:

| Rol | Token | HEX |
|---|---|---|
| Azul marino (marca) | `--color-primary` | `#173782` |
| Azul marino fuerte (texto) | `--color-primary-strong` | `#0F265C` |
| Verde azulado (acentos) | `--color-secondary` | `#226A77` |
| Verde azulado texto | `--color-secondary-strong` | `#124F59` |
| Micro-acento | `--color-accent` | `#1D7787` |
| Contorno gris medio | `--color-outline` | `#6F7785` |
| Tinta | `--color-foreground` | `#191E29` |
| Papel | `--color-background` | `#F2F3F8` |
| Superficie | `--color-card` | `#E8EBF3` |
| Borde | `--color-border` | `#AEB4C2` |

El texto siempre va desde tokens con contraste AA verificado por
`theme-contrast.test.ts` en claro y oscuro (ticket 0003). Regla: texto
siempre desde tokens; los HEX de la marca gráfica no se usan como color
de texto fuera de los lockups documentales.

## Tipografía

Estilo «terminal geométrico marino» (ticket 0003), cargada con
`next/font/google` en `src/lib/fonts.ts` y servida self-hosted (sin
requests a Google en runtime; subsets `latin`+`latin-ext`, `swap`):

- **Titulares**: Space Grotesk (`--font-display`; en web por regla base
  `h1–h6` en `main.css`, peso 700 en lockups).
- **Párrafos**: Inter (`--font-sans`, cuerpo del sitio y documentos).
- **Acento/datos**: JetBrains Mono (`--font-mono`; SKU, plazos, stack y
  microcopy en mayúsculas con tracking amplio).
- Lockup tipográfico (documentos): «Dozelix» (D mayúscula) en tinta +
  «services» (s minúscula) en verde azulado de texto, tracking −0.5
  (casing por pedido de Samuel, 2026-12-15; el nombre en texto corrido
  y metadata mantiene «Dozelix services»). En web no se usa:
  navbar y footer llevan solo el logo. La imagen OG se renderiza con la
  fuente interna de `@vercel/og` (sin webfont cargada en ese endpoint).

## Iconografía

- **UI**: iconos de línea Lucide, trazo 2px, grilla 24. Solo cuando
  identifican algo real (canales de contacto, categorías, acciones).
- **Tecnología**: nombres en texto, sin logos de marca (2026-12-13).
- **Prohibido**: gradientes, sombras de color, glow, glassmorphism,
  emojis como iconos, iconos-c cliché decorativos (Sparkles y similares)
  y cualquier contorno o sombra agregados sobre la marca (el borde
  blanco de la «D» y del «>_' es parte de su construcción).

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

Habla **Samuel**, en primera persona singular (giro del 2026-12-18,
ticket 0006; la versión de empresa quedó en el tag `empresa-2026-12-18`):

- Singular siempre: «creo», «entrego», «respondo», «trabajo contigo».
  Nunca plural de empresa («creamos», «nuestros servicios») ni «la empresa».
- Dozelix services es mi marca comercial; yo soy el único detrás, como
  startup unipersonal. Nombre visible: solo «Samuel».
- Copy concreto: plazo, pago y entregables; cero entusiasmo vacío.
- El barrido persona→empresa anterior (2026-12-12) queda como registro
  histórico en `docs/diseno-anti-slop.md`, no se reescribe.

## Aplicaciones

- **Web**: navbar con la imagen del logo entregada junto al wordmark
  visible «Dozelix services», y footer solo con el wordmark en texto, sin
  logo (pedido de Samuel, 2026-12-15). La imagen es `public/brand/logo.png`
  (recortada desde el PNG original por Samuel y
  regenerada desde `mark.svg` con `rsvg-convert` el 2026-12-15, ticket
  0003; el componente SVG `BrandMark` —geometría intacta, sin usar en el
  lockup— toma los rellenos de `--color-primary-strong` /
  `--color-secondary-strong`; las capas borde van en blanco `#FFFFFF`
  tal cual el logo vectorizado, y se adapta al tema claro/oscuro), OG con la marca en SVG inline y
  composición centrada, favicon + manifest con la marca en PNG.
- **Imagen de portada**: `cover.png` (1200×630, composición centrada
  desde el ticket 0003) para perfiles y tarjetas sociales; el SVG editable
  es `cover.svg` (Space Grotesk/Inter/JetBrains Mono).
- **GitHub org**: subir `mark-512.png` como avatar desde la configuración
  de la organización (la API no permite avatar por API).
- **Documentos**: `logo.svg` sobre papel; `logo-reversed.svg` sobre tinta
  o azul marino oscuro.
