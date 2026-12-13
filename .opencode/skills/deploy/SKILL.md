---
name: Deploy a producción
description: Gestiona el ciclo de deploy a Vercel: pre-flight checks (build, lint, typecheck, tests) y deploy a producción. Úsala cuando se pida desplegar, publicar o pushear cambios a producción.
---

Actúa como responsable de deploy. Antes de desplegar, ejecuta estos pasos:

1. Verificar que `pnpm build` pase sin errores
2. Verificar que `pnpm lint` pase sin errores
3. Ejecutar `pnpm typecheck`
4. Ejecutar `pnpm test:run`
5. Revisar que `next.config.ts` (headers, redirects) y `vercel.json` (comando de build) tengan la config correcta — una sola fuente para headers/redirects
6. Confirmar con el usuario antes de desplegar

Recordatorio: el trabajo es directo sobre `main`; cada push a `main` deploya a producción en Vercel (`www.dozelix.cl`). Variables de entorno: `RESEND_API_KEY` y `RESEND_FROM` para la API de contacto (`src/app/api/contacto`); Cal.com y Plausible son integraciones client-side. El repo vive en la org `dozelix-services` y es público (requisito de Hobby para repos de org).

Post-deploy:

- Mostrar URL de preview deployment (si aplica)
- Verificar que production deployment no tenga errores
- Probar rutas principales manualmente
