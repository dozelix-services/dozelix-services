# dozelix Services

Desarrollo web y de software pragmático, rápido y sin complicaciones. Next.js 16 + React 19 + TypeScript + Tailwind CSS.

## CI/CD

| Workflow | Status |
|----------|--------|
| Typecheck | ![Typecheck](https://github.com/dozelix/dozelix-services/actions/workflows/typecheck.yml/badge.svg) |
| Lint | ![Lint](https://github.com/dozelix/dozelix-services/actions/workflows/lint.yml/badge.svg) |
| Test | ![Test](https://github.com/dozelix/dozelix-services/actions/workflows/test.yml/badge.svg) |
| Build | ![Build](https://github.com/dozelix/dozelix-services/actions/workflows/build.yml/badge.svg) |

## Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19, shadcn/ui, Tailwind CSS 4
- **Language**: TypeScript 5 (strict)
- **Toolchain**: Vite+ (Vitest 5, Oxlint, Oxfmt)
- **Testing**: Vitest 5 + Testing Library
- **Deploy**: Vercel
- **Package Manager**: pnpm 9

## Comandos

```bash
pnpm dev            # Desarrollo local (http://localhost:3000)
pnpm build          # Build de producción
pnpm lint           # Oxlint (vía Vite+)
pnpm test           # Vitest watch (vía Vite+)
pnpm test:run       # Vitest run
pnpm test:coverage  # Coverage con thresholds
pnpm check          # Formato + lint + tipos (requiere CPU con AVX)
pnpm format         # Oxfmt (requiere CPU con AVX)
```

## Estructura

```
src/
├── app/            # Next.js App Router
├── components/     # UI + Secciones
├── data/           # Contenido estático
├── lib/            # Utilidades
└── types/          # Definiciones TypeScript
```

## Licencia

Proyecto privado — dozelix Services 2025
