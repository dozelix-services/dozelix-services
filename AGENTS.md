> Los MCPs (Notion, Figma, GitHub, Vercel) están configurados a nivel global en
> **`~/.config/opencode/opencode.jsonc`** — disponibles desde cualquier proyecto.
>
> La configuración de opencode (agentes, skills, convenios) está en la página
> **[OPENCODE](https://app.notion.com/p/OPENCODE-3948a879508e815dac38d6a5dee52c36)** en Notion.
> Usá el MCP de Notion para consultarla cuando sea relevante.

# Proyecto: web-services

Portafolio profesional — Diavel Services. React 19 + Vite 8 + TypeScript + Tailwind CSS 3.4 + shadcn/ui.

---

## Vercel

- **Team**: `diavel` (`team_0qtBKvHwZurcX3ERIXFmIaRi`)
- **Token**: `{file:.secrets/vercel-token}`
- **MCP**: remoto en `https://mcp.vercel.com` con OAuth

### Proyectos

| Proyecto | ID | Framework | Dominio |
|----------|----|-----------|---------|
| `web-services` | `prj_YHqebkNtE33csjyMbBjML3oM3mbK` | Vite | `web-services-orcin.vercel.app` |
| `portafolios` | `prj_2iYU9m2OVgoaztLz1WPAajgZLEzd` | Vite | `portafolios-weld.vercel.app` |

**Objetivo**: unificar ambos proyectos en un solo monolito Vite + TypeScript + Tailwind, desplegado en el team `diavel` bajo un único dominio (`.env: VERCEL_TOKEN`).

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

### `@frontend-dev` — Frontend Developer

Implementa interfaces visualmente ricas con animaciones, micro-interacciones, efectos y atención al detalle. Rechaza el minimalismo vacío, abraza el maximalismo expresivo.

- **Modo**: subagent
- **Permisos**: lectura + escritura + bash (edición completa)
- **Uso**: `@frontend creá una sección Hero maximalista con animaciones, glitch y gradientes`
- **Áreas**: UI development, animaciones CSS, micro-interacciones, efectos visuales (neón, glitch, glassmorphism), diseño responsive, CSS/Tailwind avanzado, SVG, gradientes, tipografía expresiva, paletas de color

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

Skill definida en Notion: **[skill-git](https://app.notion.com/p/skill-git-3948a879508e817fbec9cefe4b8f98ca)**

- **Activación**: keywords `commit`, `push`, `branch`, `PR`, `merge`, `git`
- **Convencional commits** en español
- **Estrategia**: `feature/*` → PR a `develop` → PR a `main`
- **Hotfix**: `fix-*` desde `main` → PR a `main` (con backmerge a `develop`)
- El skill local `.opencode/command/git.md` carga instrucciones desde Notion vía MCP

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

## Base de conocimiento en Notion

Las databases están bajo **`proyecto: web services`** en Notion, consultables vía MCP:

| Database | ID | Propósito |
| -------- | -- | --------- |
| **Services** | `3948a879-508e-8163-a9c9-d8971e73e169` | Servicios ofrecidos con precio, categoría y estado |
| **Case Studies** | `3948a879-508e-81a1-ac4a-c7117a7f74cc` | Casos de estudio y proyectos realizados |
| **Site Config** | `3948a879-508e-81d4-90a7-efb6ca0d122b` | Bio, contacto, redes sociales y config del sitio |
| **Daily Notes** | `3948a879-508e-819f-99e4-ccca72f9de54` | Notas diarias, tareas y registro de actividad (bajo `documentación`) |
