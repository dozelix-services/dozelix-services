# 0005 — Nav inferior móvil fija, sin giggle transicional al hacer scroll

Reporte de Samuel (2026-12-15, con grabación en teléfono real): al hacer
scroll, la nav inferior móvil se desplaza hacia abajo y al volver hacia
arriba se desplaza hacia arriba, transitoriamente, y regresa a su sitio
cuando termina la animación de la toolbar del navegador. «Debe ser fijo».

## Causa verificada (análisis frame a frame del video)

- El desplazamiento es de la caja completa de la nav (±~23 px CSS medidos,
  con recorte bajo el borde de la pantalla en un sentido y contenido visible
  bajo la nav en el otro): no es un cambio de padding ni de paint.
- Chrome Android redimensiona transitoriamente el layout viewport mientras
  la toolbar se muestra/oculta (el borde inferior del viewport se mueve
  decenas de px) y lo restaura al terminar la animación. La posición
  asentada es la misma con toolbar visible u oculta; el `fixed bottom-0`
  sigue al viewport transitorio → giggle en ambos sentidos.
- En emulación de escritorio no se reproduce (verificado con Playwright,
  dispositivo Pixel 5: la nav queda clavada en todo el scroll): es
  comportamiento del navegador real con toolbar dinámica.

## Historia de usuario

Como visitante en móvil quiero la navegación inferior siempre en el mismo
sitio visual para que hacer scroll no distraiga ni provoque saltos.

## Criterios de aceptación

- Given la página en un teléfono real, when hago scroll hacia abajo o hacia
  arriba, then la nav inferior no se desplaza en pantalla durante la
  animación de la toolbar (se contra-translada lo que el viewport se mueve).
- Given la orientación del teléfono o un resize genuino, when cambia el
  viewport de forma permanente, then la nav se reasienta en el fondo sin
  quedar flotando ni recortada.
- Given escritorio (pointer fino), then el comportamiento es el actual:
  `fixed bottom-0` sin compensador.
- La suite existente sigue verde; la lógica de compensación queda cubierta
  por tests unitarios puros.

## Alcance

- Compensador por `visualViewport` en `MobileBottomNav` que publica la
  corrección en `--stable-bottom-correction` (documentElement).
- `StickyMobileCTA` y `CookieBanner` consumen la misma corrección para
  moverse junto a la nav (son barras fijas inferiores apiladas).
- Sin cambios en el meta viewport: agregar `viewport-fit=cover` alteraría
  `env(safe-area-inset-bottom)` en iOS y es otro cambio.

Verificación en dispositivo real: re-grabar el mismo gesto de scroll tras
desplegar; la nav debe permanecer en la misma Y de pantalla.

## Revisión 2026-12-15 — bug recesivo tras el primer deploy (video 2)

La primera versión comparaba contra una línea base fija (alto al cargar) y
nunca reasentaba en el modo shrink de Chrome Android (sin salto de
`offsetTop`): con la toolbar oculta asentada, la corrección quedaba aplicada
de forma permanente y la nav flotaba ~51 px CSS sobre el CTA (borde superior
de la nav: y=1606 asentado oculto vs y=1759 en reposo, medido frame a frame).

Rediseño: banda muerta [svh, lvh] medida con unidades CSS. En ambos estados
asentados el `fixed bottom-0` nativo ya deja la nav en el borde visible
(corrección 0); solo se contra-translada el overshoot transitorio fuera de
la banda durante la animación de la toolbar. Sin reasentados que detectar.
Se mantiene el resguardo de teclado (gap > 120 px) y zoom (scale > 1).

## Revisión 2 (2026-12-15) — la banda muerta no bastó en Chrome Android

Con la versión de banda muerta el giggle volvió en el teléfono: en el modo
shrink de Chrome Android el borde inferior del viewport se mueve *mientras
el alto aún está dentro de la banda* (el borde superior se desplaza recién
al final), así que con corrección 0 dentro de la banda la nav igual salta.

Rediseño final, por modo según navegador:

- Chrome Android (`bound`): la corrección sigue a la última cota asentada
  (svh/lvh). Cancela el avance del borde inferior durante toda la
  transición, incluso dentro de la banda, y al llegar el alto a la cota
  opuesta reasienta con corrección 0 en el mismo commit en que el borde
  superior se desplaza (sin salto ni flotación).
- iOS Safari y Firefox (`deadband`): viewport continuo acoplado; corrección
  0 dentro de la banda y solo overshoot fuera de ella.

Además se quitó `env(safe-area-inset-bottom)` del padding inferior de la
nav: ese inset cambia con la toolbar en Chrome Android y desplaza el
contenido interno de la barra.

## Revisión posterior — signo invertido en CTA y banner

Al revisar el código se detectó que CTA y banner sumaban la corrección a
`bottom`, donde el signo en pantalla es el opuesto al del `translateY` de la
nav: en vez de moverse junto a ella, se alejaban (hasta ~2× la corrección de
separación en modo `bound`). Corregido: el CTA resta la variable en su
`calc(...)` y el banner usa el mismo `transform` que la nav. Los tests ahora
fijan el signo.
