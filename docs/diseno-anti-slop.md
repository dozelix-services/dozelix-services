# Diseño anti-SLOP — Dozelix services

Fecha: 2026-12-12 · Alcance: todo el frontend (`src/`). Verificable con grep
(`pnpm` no requerido): al cerrar, `grep -rnE "pulse-glow|blur-\[|bg-gradient|Sparkles|TypeWriter|Reveal|shadow-\[0_" src`
solo debe devolver coincidencias en tests que documentan la regla o nada.

## Qué era SLOP en este sitio (auditoría 2026-12-12)

| Patrón | Dónde estaba |
|---|---|
| Orbes difuminados con `blur-[60px]` + animación `pulse-glow` infinita | `Hero.tsx`, `CTA.tsx`, tokens en `main.css` |
| Mesh gradient en el `body` | `main.css` |
| Mockup falso de navegador: semáforos rojo/amarillo/verde, barras skeleton, badge flotante con pulso | `HeroDecor.tsx` |
| Efecto typewriter y fade-up al hacer scroll (`Reveal` + `useInView`) | `TypeWriter.tsx` (sin uso en producción), `Reveal.tsx`, `.reveal` en CSS |
| Todo en píldora: botones, badges, links de nav, filtros, tags | `button.tsx`, `Badge.tsx`, `Navbar.tsx`, `SkillBadge.tsx` |
| Icono genérico en caja teñida repetido 6 veces (Globe, ShoppingCart…) + badge "Enfoque Práctico" ×6 | Servicios en home y `/servicios` vía `ServiceCard` |
| `rounded-3xl` + sombra difusa arbitraria + `hover:-translate-y-1` en cada tarjeta | `Card.tsx`, `ProjectCard.tsx`, FAQ, contacto, páginas legales |
| Copy de relleno: "llevar tu PyME al siguiente nivel", "acelerar el crecimiento", "Comienza hoy mismo", "Soluciones diseñadas para…" | Hero, home, CTA, `/servicios`, footer |

## Principios aplicados

1. **La tipografía y los datos mandan.** Jerarquía por tamaño/peso y filas
   regleadas (bordes 1px), no por cajas teñidas con icono.
2. **Sin decoración que no informa.** Fuera orbes, gradientes, glow, mockups
   ficticios, typewriter y reveals. Animación solo funcional (skeleton de
   carga, indicador de foco).
3. **Radios con criterio.** Píldoras solo donde el elemento es intrínsecamente
   redondo (puntos de estado). Botones y tags: `rounded-md`/`rounded-lg`.
4. **Los iconos solo cuando identifican algo real** (canales de contacto,
   categoría del proyecto). Nada de `Sparkles` ni iconos-cliché de servicio.
5. **Copy concreto.** Plazos, pagos y entregables; cero entusiasmo vacío.
6. **Contraste intacto.** Los tokens de texto no cambian; manda
   `theme-contrast.test.ts` (AA ≥ 4.5:1).

## Glassmorphism: en revisión (Samuel, 2026-12-12)

Primero declaración de Samuel: «manten el glassmorfismo, es decisión mía».
Minutos después, el mismo Samuel pidió **sugerir diseños diferentes al
glassmorfismo**. Estado: la implementación en curso conserva el glass en el
cromo fijo (navbar, barras móviles; tarjetas solo translúcidas, sin blur,
por perf en N4100 — el test de `Card` lo fija) **hasta que Samuel elija**
una de las alternativas de abajo. Ninguna alternativa toca los tokens de
texto: el contraste AA (`theme-contrast.test.ts`) se mantiene en todas.

### Alternativas propuestas (2026-12-12)

| Dirección | Cómo se ve | Radio / sombra | Tipografía | A favor | Riesgo |
|---|---|---|---|---|---|
| **A. Editorial / ficha técnica** ⭐ recomendada | Fondo papel plano, filas regleadas 1px, números mono `01–06`, un solo bloque sólido de tinta (CTA) | 6px / ninguna | Sans sistema; mono solo para datos | Creíble y atemporal para PyMEs; 0 blur (ideal N4100); ya está ~70% implementada en esta pasada; máxima legibilidad | Menos «wow» tecnológico |
| **B. Brutalismo suave** | Bordes 2px de tinta, bloques de color sólido (azul rey / jade), titulares grandes a sangre | 0–4px / sombra dura desplazada (2–4px, sin difuminar) | Sans sistema extrabold | Inconfundible, cero coste de render, barato de implementar con tokens actuales | Puede sonar juvenil; calza mal con clientes formales (abogados, clínicas) |
| **C. SaaS sólido** | Superficies opacas claras, secciones alternas blanco/`card`, azul en CTA, mucho aire | 8–12px / sombra mínima | Sans sistema | Familiar para el público PyME; orientado a conversión | Es la plantilla SaaS genérica: sin datos reales vuelve a ser SLOP |
| **D. Dark técnico** | Fondo tinta permanente, texto claro, mono abundante, acento jade, rejilla de puntos fina (sin blur) | 6px / ninguna | Sans + mono sistema | Distintivo para un dev; dialoga con pentesting; la OG actual ya es oscura | Revierte el tema claro único; intimida a público no técnico; hay que recalibrar contraste |

Recomendación de Saulo: **A**. Es la única que baja el coste de render a
cero, conserva la paleta azul rey + jade ya testeada y se diferencia por
información real (ficha de entrega, índice de servicios) en vez de por
efectos. Si se elige A, el paso final es retirar `backdrop-blur` y las
translucencias del cromo, dejándolo todo sólido.

### Segunda vuelta: propuestas sin glass y sin reciclar iteraciones previas

Observación de Samuel (2026-12-12): la tabla anterior ofrece en base a
memoria/diseños previos. Correcto en parte: la **D** reciclaba el modo
oscuro ya descartado (2026-12-11) y la **C** era el sitio actual sin blur;
la **A** además ya venía ~70% implementada en esta pasada. Quedan
descartadas. Nota de fuente: esto no salió de `memory.md` (el AGENTS.md del
proyecto prohíbe cargarlo); salió del código auditado en esta sesión y del
`git log` (monocromática → azul rey/jade, tema claro único).

Direcciones nuevas, ninguna usa glassmorphism ni una iteración anterior:

| Dirección | Cómo se ve | Detalle distintivo |
|---|---|---|
| **E. Orden de trabajo de taller** ⭐ | Papel hueso plano, formulario regleado con casillas `[ ]`, folio mono arriba a la derecha, titulares sans a la izquierda | Sello circular doble anillo «Concepción · Chile» como elemento de sección; habla el idioma de la PyME (taller, faena, orden de trabajo) sin disfraz tech |
| **F. Blueprint invertido** | Hero y CTA como campo azul rey sólido con trazos blancos finos y anotaciones de cota tipo plano técnico (`— 5–10 días hábiles —`); resto del sitio en papel claro | El color de marca pasa a ser el fondo, no el acento; inconfundible en la OG y en miniatura |
| **G. Diario broadsheet** | Titulares serif del sistema (Georgia/`serif`), columnas separadas por filetes, línea de fecha y firma «Samuel Mendoza, Concepción» | Cambia la era tipográfica completa (no Swiss/system sans); artesanal y humano, cero efectos |
| **H. Bauhaus de taller** | Marcadores geométricos primarios (cuadrado, semicírculo, barra) en azul rey/jade/mostaza solo decorativo; textos siguen en tinta AA | mostaza es token nuevo pero solo decorativo sin texto encima: el contraste AA no se toca |

Recomendación revisada: **E** si prima credibilidad local, **F** si prima
ser reconocible al instante. Ambas eliminan el blur por completo (coste
cero en N4100) y dejan los tokens de texto intactos.

### Decisión de mensaje (Samuel, 2026-12-12, tercera vuelta)

«Recordemos el mensaje que queremos dar: tienda E-commerce de una Sociedad
por Acciones donde compras servicios». Esto fija la dirección: **no** es un
portafolio personal con efectos, es la vitrina-catálogo de una empresa que
vende servicios como productos. Se adopta la síntesis **E + catálogo**:

- Servicios = fichas de producto con SKU mono (`SERV-01`…), categoría,
  público («ideal para») y plazo de entrega tratado como despacho.
- Lenguaje de compra honesto: no hay carrito ni precios publicados en el
  repo, así que el CTA es «cotizar» (agendar llamada), con condiciones
  reales ya publicadas en el sitio: pago 50/50 y entrega 5–10 días hábiles.
  Nada de checkout ficticio.
- Sin glassmorphism: superficies sólidas sobre papel plano (cero blur,
  cero sombras difusas). La excepción de la primera vuelta queda revocada
  por esta decisión de mensaje.
- Pendiente para una slice siguiente (fuera de esta pasada de diseño):
  arquitectura de información de empresa — «Sobre mí» → empresa/SpA, razón
  social legal y precios de catálogo si Samuel decide publicarlos. No se
  inventan RUT, precios ni datos legales en esta pasada.

## Cambios por componente

- `main.css`: sin mesh gradient ni `pulse-glow` ni `.reveal`; fondo plano.
- `Hero`: fuera orbes y badge con brillo; línea mono de contexto; fila de
  datos regleada (plazo / SEO / panel) en vez de 3 checks idénticos.
- `HeroDecor`: el mockup de navegador se reemplazó por una ficha real de
  entrega; **revertido el mismo día por decisión de Samuel** («no me gustó
  como quedó la primera impresión, quiero que vuelva la web embebida
  diseñada en CSS»). Vuelve tal cual estaba en HEAD, con su token
  `--shadow-glass-strong`. La ficha de compra queda documentada en git.
- Servicios: índice numerado `01–06` con filas regleadas; sin iconos ni
  badge repetido. `ServiceCard` cambia su API: `(title, description, example, index)`.
- `CTA`: bloque sólido de tinta, alineado a la izquierda, copy concreto.
- `FAQ`: lista regleada numerada; fuera iconos de interrogante en caja.
- `ProjectCard`: fuera línea de gradiente y `Sparkles`; tags de stack planos.
- `ProcessSection`: pasos numerados sin cajas de icono.
- `Navbar`: cromo fijo sólido (sin glass, según decisión de mensaje);
  links rectangulares, sin sombra.
- OG image: sin orbes blur ni glow; lockup tipográfico plano.
- Eliminados: `Reveal.tsx`, `useInView.ts`, `TypeWriter.tsx` (+ su test).

## Revisión — estilo terminal geométrico marino (Samuel, 2026-12-15)

Ticket `docs/tickets/0003-estilo-terminal-geometrico-marino.md`: el estilo
compartido de Gemini `@terminal_geometrico_marino` se aplica en todo el
sistema y reemplaza decisiones anteriores de este documento:

- **Paleta**: azul marino profundo + verde azulado oscuro con contorno gris
  medio sobre fondos claros (fuera el ámbar H38 y el jade H164 como
  protagonistas). Contraste AA fijado por test también en `.dark`.
- **Geometría**: radios angulares de 2–6 px en la escala `--radius-*`; las
  piezas gráficas (OG, portada, `HeroDecor`) componen centrado y equilibrado.
- **`HeroDecor`**: fuera el blob orgánico y la sombra difusa
  (`--shadow-glass-strong` eliminado); backdrop de polígonos angulares y
  semáforos del mockup en paleta marina. La excepción de sombra de la
  primera vuelta queda revocada; el mockup mismo se mantiene.
- **Tipografía**: Space Grotesk / Inter / JetBrains Mono vía
  `next/font/google` (self-hosted). Revierte la decisión «cero webfonts»;
  el coste se contiene con subsets `latin`+`latin-ext` y `display: swap`.
- Se mantienen intactas las reglas anti-SLOP de fondo: sin gradientes
  decorativos, sin glassmorphism, sin blur, sin orbes ni glow.

## Hosting — decisión consciente (Samuel, 2026-12-12)

Al conversar sobre Vercel quedó establecido: cobrar en el frontend **no**
es el gatillo; el plan Hobby de Vercel es solo personal/no comercial
(Términos §4) y dozelix es uso comercial (tienda de servicios de una SpA),
aunque hoy no haya checkout in-site. Samuel decidió **dejar Hobby por
ahora**, asumiendo el riesgo de pausa/borrado sin aviso. Salidas cuando se
quiera regularizar: subir Vercel a Pro (US$20/mes por developer seat) o
migrar producción a Cloudflare (free sin cláusula non-commercial). Queda
como pendiente explícito, no como descuido.
