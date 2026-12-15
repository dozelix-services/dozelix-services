# 0003 — Estilo «terminal geométrico marino» en todo el sistema

Pedido de Samuel (2026-12-15): aplicar en absolutamente todo el estilo
compartido de Gemini `@terminal_geometrico_marino`, ya no solo registrarlo.

## Estilo de origen

- Diseño gráfico geométrico limpio y angular, líneas nítidas, contornos
  uniformes en gris medio.
- Contraste entre azul marino profundo y verde azulado oscuro sobre fondos
  claros; composiciones centradas y equilibradas en las piezas gráficas.
- Prohibido: copiar los elementos gráficos de la imagen de referencia en
  piezas generadas, texturas saturadas, sombras pesadas, ruido y paletas
  neón discordantes.
- Tipografía: Space Grotesk (titulares), Inter (párrafos), JetBrains Mono
  (acento/datos).

Muestreo de la imagen de referencia (2026-12-15): azul dominante `#0F295C`,
verde azulado `#12505B`, contorno gris `#6C7382/#707785`.

## Diagnóstico (sistema actual)

- Paleta 60/30/10 con ámbar H38 (`src/css/main.css`), azul rey claro
  `hsl(224 72% 50%)` y jade H164 — familia cercana, otros valores.
- Fuentes del sistema sin webfont (decisión «cero webfonts» en
  `docs/identidad-marca.md`), titulares con la misma sans del cuerpo.
- Marca gráfica con otros HEX (`#6475CE`/`#45B890`, contorno tinta).
- `HeroDecor`: blob orgánico, semáforos rojo/amarillo/verde y sombra difusa.
- OG y portada: lockup alineado a la izquierda, colores de la marca anterior.

## Alcance

1. **Tokens** (`src/css/main.css`): `primary` azul marino profundo,
   `secondary`/`accent` verde azulado oscuro (fuera el ámbar), nuevo token
   `outline` gris medio, inversión dark con la misma familia; radios
   angulares (2–6 px) en la escala `--radius-*`; sin `--shadow-glass-strong`.
2. **Tipografía**: `src/lib/fonts.ts` con `next/font/google` (Space Grotesk,
   Inter, JetBrains Mono, variables CSS, `latin`+`latin-ext`, self-hosted);
   titulares con `--font-display` vía regla base en `main.css`.
3. **Marca**: `BrandMark`, `public/brand/*.svg`, `public/favicon.svg` y PNG
   derivados (avatar, favicons, `cover.png`, logo de navbar) con la paleta
   nueva; variantes reversed con la inversión dark de la paleta.
4. **Piezas gráficas**: OG (`opengraph-image.tsx`) y portada centradas y con
   la nueva paleta; `HeroDecor` geométrico angular sin blob, semáforos de
   navegador ni sombra difusa; `CalEmbed` con el azul marino nuevo.
5. **Docs**: esta aceptación en `docs/identidad-marca.md`, `AGENTS.md` y la
   nota de revisión en `docs/diseno-anti-slop.md`.

Fuera de alcance (funcionales, no decorativos): color semántico de estados
(ACTIVO/EN CURSO/PAUSADO en `ProjectStatusBadge`) y errores de formulario en
rojo; texto editorial alineado a la izquierda por legibilidad (las
composiciones gráficas sí van centradas).

## Criterios de aceptación

- [x] `pnpm typecheck`, `pnpm lint` y `pnpm test:run` en verde, con
      `theme-contrast` extendido al bloque `.dark` (AA ≥ 4.5:1 en claro y
      oscuro) y test de regresión del estilo en
      `src/lib/__tests__/estilo-marino.test.ts`.
- [x] Ningún `#6475CE`, `#45B890` ni `#2455db` queda en `src/` ni
      `public/brand/`; el ámbar H38 desaparece de los tokens.
- [x] Las tres fuentes se cargan vía `next/font/google` y los titulares
      (`h1`–`h6`) usan Space Grotesk sin tocar cada página.
- [x] PNG de marca regenerados desde los SVG actualizados.

Seam de verificación: `pnpm typecheck && pnpm lint && pnpm test:run` +
`pnpm build` (descarga de fuentes en build) y revisión visual del OG.

## Adenda 2026-12-15 — geometría del logo vectorizado

Samuel adjunta el logo vectorizado (`logo-d.svg`, grilla 1024, capas de
contorno/relleno). Se reemplaza la geometría suavizada anterior por esa
exacta —D ochavada, «>» en paralelogramo, «_» romboidal— en `mark*.svg`,
`logo*.svg`, `cover.svg`, `favicon.svg`, `BrandMark` y la OG inline, con
viewBox recortado `141 75 819 875` y los PNG regenerados. El archivo se
integra sin su metadata C2PA y con su borde tal cual: blanco
`#FFFFFF` en todas las variantes (confirmado por Samuel; sobre papel
el borde exterior se funde con el fondo y se lee donde toca
azul/verde). El token `--color-outline` gris medio queda solo como
ayuda de UI en el sitio, ya no como borde de la marca.
