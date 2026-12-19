---
name: deploy
description: Gestiona el ciclo de deploy a Vercel: pre-flight checks (build, lint, typecheck, tests) y deploy a producción. Úsala cuando se pida desplegar, publicar o pushear cambios a producción.
---

Actúa como responsable de deploy. Antes de desplegar, ejecuta estos pasos:

1. Verificar que `pnpm build` pase sin errores
2. Verificar que `pnpm lint` pase sin errores
3. Ejecutar `pnpm typecheck`
4. Ejecutar `pnpm test:run`
5. Revisar que `next.config.ts` (headers, redirects) y `vercel.json` (comando de build) tengan la config correcta — una sola fuente para headers/redirects
6. Confirmar con el usuario antes de desplegar

## Mecanismo de deploy: automático por push

El deploy a producción es **automático en Vercel por cada push a `main`**
(integración GitHub→Vercel del repo `dozelix-services/dozelix-services`):
pushear el commit dispara el build en Vercel y promueve el resultado a
`www.dozelix.cl`. **El camino normal es commit + push; no desplegar por CLI
de rutina.**

El deploy manual por CLI es solo fallback: si transcurridos ~5 minutos del
push no existe deployment para el commit pusheado (revisar con
`pnpm dlx vercel ls --format json`, campo `meta.githubCommitSha`), recién
entonces desplegar con `pnpm dlx vercel --prod` (ojo: `pnpm deploy` choca
con el builtin `deploy` de pnpm y falla con `ERR_PNPM_NOTHING_TO_DEPLOY`)
y reportar la anomalía al usuario. Registro: el 2026-12-13 un push no
generó deployment visible en ~16 min y se usó el fallback por CLI; el
mecanismo oficial sigue siendo el automático por push (confirmado por
Samuel).

Recordatorio: el trabajo es directo sobre `main`; cada push a `main` deploya a producción en Vercel (`www.dozelix.cl`). Variables de entorno: `RESEND_API_KEY` y `RESEND_FROM` para la API de contacto (`src/app/api/contacto`); Cal.com y Plausible son integraciones client-side. El repo vive en la org `dozelix-services` y es público (requisito de Hobby para repos de org).

Post-deploy (verificar el deployment automático, no darlo por hecho):

- Esperar a que el deployment del commit pusheado aparezca y quede `READY`
  (`pnpm dlx vercel ls --format json`, comparar `meta.githubCommitSha`)
- Mostrar la URL del deployment de producción
- Verificar que `https://www.dozelix.cl` sirva el HTML nuevo (buscar un
  marcador del cambio en el HTML) y que el deployment no tenga errores
- Probar rutas principales manualmente (`/`, `/servicios`, `/portafolio`,
  `/sobre-mi`, `/contacto`, `/privacidad`, `/terminos`, `/gracias` → 200;
  `/empresa` → redirect 308 a `/sobre-mi`)
