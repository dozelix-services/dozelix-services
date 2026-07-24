---
description: Flujo de trabajo de git para el proyecto. Se activa con keywords: commit, push, branch, PR, merge, git.
---

## Ramas principales

| Rama | Propósito |
|------|-----------|
| `main` | Producción. Solo se actualiza vía PR desde `develop` o hotfix directo. Siempre deployable. |
| `develop` | Integración. Rama base para features. Recibe PRs de `feature/*`. |

## Ramas de soporte

| Rama | Origen | Destino | Propósito |
|------|--------|---------|-----------|
| `feature/*` | `develop` | `develop` | Nuevas funcionalidades |
| `fix-*` | `main` o `develop` | `main` y `develop` | Hotfixes críticos |

## Flujo estándar

### Features
```
develop  ────────────────────────
           \              /
feature/auth  ───────────
```
1. Crear `feature/<nombre>` desde `develop`
2. Desarrollar y commitear
3. Hacer PR de `feature/<nombre>` → `develop`
4. Revisar y mergear a `develop`
5. Eliminar rama feature

### Release a producción
```
develop ────────
              \
main    ───────
```
1. Cuando `develop` está estable, crear PR de `develop` → `main`
2. Mergear a `main`
3. `main` se deploya automáticamente (Vercel)

### Hotfixes
```
main    ────────────────
         \            /
fix-crash  ──────────
```
1. Crear `fix-<desc>` desde `main`
2. Corregir y commitear
3. PR de `fix-*` → `main` (y también a `develop` para mantener sincronía)

## Convenciones de commits

Usar **conventional commits** en español:

| Tipo | Uso | Ejemplo |
|------|-----|---------|
| `feat:` | Nueva funcionalidad | `feat: agrega formulario de contacto con EmailJS` |
| `fix:` | Corrección de bug | `fix: corrige validación de email en formulario` |
| `refactor:` | Cambio sin agregar funcionalidad ni corregir bug | `refactor: extrae componente ServiceCard` |
| `style:` | Solo estilo/formato | `style: ajusta espaciado en Navbar` |
| `docs:` | Documentación | `docs: actualiza README con instrucciones de deploy` |
| `chore:` | Mantenimiento (deps, config) | `chore: actualiza dependencias de seguridad` |

Formato: `tipo: mensaje descriptivo en imperativo`

## Qué NO hacer
- ❌ NO forzar push (`--force`) sin autorización explícita
- ❌ NO committear secrets, tokens, `.env`, `node_modules/`, `dist/`
- ❌ NO usar `-i` (interactive) en git rebase sin preguntar
- ❌ NO hacer `--amend` sin preguntar
- ❌ NO crear commits vacíos
- ❌ NO mergear `develop` → `main` sin PR
- ❌ NO deployar desde `feature/*` directo a producción
