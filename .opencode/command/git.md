---
description: Flujo de trabajo de git para el proyecto. Se activa con keywords: commit, push, branch, PR, merge, git.
---

Usá el MCP de Notion para leer la página **[skill-git](https://app.notion.com/p/skill-git-3948a879508e817fbec9cefe4b8f98ca)** con el flujo completo de git.

## Resumen rápido

- **Dos ramas principales**: `main` (producción) y `develop` (integración)
- **Features**: `feature/*` desde `develop` → PR a `develop`
- **Release**: PR de `develop` → `main`
- **Hotfix**: `fix-*` desde `main` → PR a `main` (y backmerge a `develop`)
- **Commits**: conventional commits en español (`feat:`, `fix:`, `refactor:`, etc.)
- **NO** forzar push, committear secrets, amend sin preguntar, ni merge directo a `main` sin PR
