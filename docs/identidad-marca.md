# Identidad de marca — dozelix Services

Fecha: 2026-12-12 · Responsable de uso: todo el frontend y perfiles públicos
de la empresa. Esta guía formaliza lo que ya vive en `public/brand/`,
`src/components/ui/LogoMark.tsx` y los tokens de `src/css/main.css`.

## Concepto

**La «D» mayúscula + el punto jade.** Un solo gesto, geométrico y plano:

- La **D mayúscula** construida de formas puras (vástago vertical a la
  izquierda + cuenco circular centrado) = la inicial de dozelix, sólida
  y de tienda. (La minúscula se descartó: su forma se confundía con una «b».)
- El **punto jade** junto a la base = el punto de dominio (`.cl`) y el
  cursor de terminal: la empresa vende presencia web.
- Cero gradientes, cero brillo/glow, cero glassmorphism en la marca. La
  identidad es plana porque el sitio también lo es (ver
  `docs/diseno-anti-slop.md`).

Construcción en grilla 64×64: cuadrado radio 14 · path de la «D» en
fill-rule evenodd — contorno M16 14h18a18 18 0 0 1 0 36H16z (vástago
izquierdo + semicírculo) con contraforma M27 25h7a7 7 0 0 1 0 14h-7z ·
punto centro (56,46) r3.

## Archivos (`public/brand/`)

| Archivo | Uso |
|---|---|
| `mark.svg` | Marca sobre azul rey. Favicon, avatar, navbar. |
| `mark-ink.svg` | Marca sobre tinta. Cuando el azul compite con otro elemento. |
| `logo.svg` | Lockup horizontal para fondos claros (documentos, presentaciones). |
| `logo-reversed.svg` | Lockup horizontal para fondos oscuros. |
| `mark-512.png` | Avatar de la organización en GitHub y redes (subir manual). |

En la web, el componente `LogoMark` replica `mark.svg` en JSX (sin petición
extra). El favicon (`public/favicon.svg` + PNGs generados) es la misma marca.

## Color

Tokens del sitio (`src/css/main.css`) y su HEX equivalente:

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

El punto jade usa `#35C9A7` (jade brillante) porque el jade de texto
(`#347967`) no se lee sobre el azul de la marca. Regla: texto siempre desde
tokens con contraste AA verificado por `theme-contrast.test.ts`.

## Tipografía

- Sans del sistema (`system-ui…`), peso 800 en titulares de marca, 700 en
  lockup; monoespaciada del sistema solo para datos (SKU, plazos, stack).
  Cero webfonts: descarga cero, coherente con el hardware modesto.
- Lockup: «dozelix» en tinta + «Services» en jade de texto, minúsculas,
  tracking −0.5.

## Iconografía

- **UI**: iconos de línea Lucide, trazo 2px, grilla 24. Solo cuando
  identifican algo real (canales de contacto, categorías, acciones).
- **Tecnología**: logos de marca en tinta o color de marca (simple-icons /
  SVG locales en `public/skills/`), nunca imágenes externas por CSP.
- **Prohibido**: gradientes, sombras de color, glow, glassmorphism,
  emojis como iconos, iconos-cliché decorativos (Sparkles y similares).

## Tamaños y espacio libre

- Marca digital mínima: **16px** (favicon). Por debajo pierde la contraforma.
- Lockup mínimo: **96px** de ancho en pantalla; en print, 25mm.
- Espacio libre: el alto del punto jade (∅7 en la grilla) ×4 en cada lado.
- No rotar, no estirar, no recolorear fuera de esta paleta, no agregar
  contornos ni sombras a la marca.

## Voz de marca

Habla la **empresa** (tienda SpA), nunca una persona:

- Plurales de empresa: «creamos», «respondemos», «entregamos».
- Copy concreto: plazo, pago y entregables; cero entusiasmo vacío.
- Nada de currículum: sin «habilidades de», sin «rol de», sin primera
  persona singular. Ver barrido persona→empresa en `docs/diseno-anti-slop.md`.

## Aplicaciones

- **Web**: navbar/footer con `LogoMark`, OG con placa azul + «d» + punto,
  favicon + manifest con la marca en PNG.
- **GitHub org**: subir `mark-512.png` como avatar desde la configuración
  de la organización (la API no permite avatar por API).
- **Documentos**: `logo.svg` sobre papel; `logo-reversed.svg` sobre tinta
  o azul rey oscuro.
