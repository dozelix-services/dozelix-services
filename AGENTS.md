> La configuración global de opencode (agentes, skills, MCPs, convenios) está en la página
> **[OPENCODE](https://app.notion.com/p/OPENCODE-3948a879508e815dac38d6a5dee52c36)** en Notion.
> Usá el MCP de Notion para consultarla cuando sea relevante.

# Proyecto: web-services

Portafolio profesional — Diavel Services. React 19 + Vite 8 + TypeScript + Tailwind CSS 3.4 + shadcn/ui.

---

## Agents

### `@bluehat` — QA funcional

Revisa calidad, funcionalidad, UX, rendimiento y cobertura de tests en proyectos web.

- **Modo**: subagent
- **Permisos**: solo lectura + bash (sin edición)
- **Uso**: `@bluehat revisá la página de Servicios`
- **Áreas**: funcionalidad, UX, código, rendimiento, build

### `@redhat` — QA de seguridad

Auditoría OWASP, pentest, vulnerabilidades web.

- **Modo**: subagent
- **Permisos**: solo lectura + bash (sin edición)
- **Uso**: `@redhat auditá seguridad del proyecto`
- **Áreas**: OWASP Top 10, headers de seguridad, dependencias, autenticación y datos, infraestructura

### `@debugfix` — Depuración y corrección técnica

Corrige bugs, vulnerabilidades y problemas de calidad identificados por QA.

- **Modo**: subagent
- **Permisos**: lectura + escritura + bash (edición completa)
- **Uso**: `@debugfix corregí los issues del QA`

---

## Skills

### plan (default)

El proyecto usa `default_agent: plan`. El skill `plan` (`.opencode/command/plan.md`) activa el flujo:

1. El usuario dice el objetivo del día (1 frase)
2. La IA genera un checklist numerado
3. El usuario aprueba el plan
4. Ejecución paso a paso
5. Resumen y siguiente paso

### git — Flujo de trabajo git

Skill global definida en Notion: **[skill-git](https://app.notion.com/p/skill-git-3948a879508e817fbec9cefe4b8f98ca)**

- **Activación**: keywords `commit`, `push`, `branch`, `PR`, `merge`, `git`
- **Convencional commits** en español
- **Estrategia**: `feature/*` → PR a `develop` → PR a `main`
- **Hotfix**: `fix-*` desde `main` → PR a `main` (con backmerge a `develop`)
- El skill local `.opencode/command/git.md` carga las instrucciones desde Notion vía MCP

---

## Stack

- React 19 + Vite 8 + TypeScript + Tailwind CSS 3.4 + shadcn/ui + React Router v6
- Fuente: JetBrains Mono
- Dark theme: `bg-background` (`#0a0a0a`), `text-primary` (`#00ff41`), `text-secondary` (`#00e5ff`)
- Border-radius: 0, sin sombras

## Convenios

- Código en español
- Diagramas en Mermaid
- Branch strategy: `feature/*` → `develop` → `main`
- Hotfix: `fix-*` puede ir directo a `main`/`develop`
- Sin backend: formularios via EmailJS, agendamiento futuro via Cal.com/Calendly, pagos via Mercado Pago

---

## MCPs configurados

| MCP | Propósito | Token |
| ----- | ----------- | ------- |
| Notion | Leer y escribir en Notion | `.secrets/notion-token` |
| Figma | Leer y escribir diseños (remote) | — |
| GitHub | Gestionar repos, issues, PRs | `.secrets/github-token` |
