# Dozelix services

Desarrollo web y de software pragmático, rápido y sin complicaciones. Next.js 16 + React 19 + TypeScript + Tailwind CSS.

## CI/CD

![CI](https://github.com/dozelix-services/dozelix-services/actions/workflows/ci.yml/badge.svg)

Un solo workflow (`.github/workflows/ci.yml`) con matriz build/lint/test/typecheck.

## Stack

- **Framework**: Next.js 16 (App Router)
- **UI**: React 19, Tailwind CSS 4; componentes propios en `src/components/ui/` (`cva` + `cn()`, sin shadcn/@radix)
- **Language**: TypeScript 5 (strict)
- **Toolchain**: ESLint 9; Vitest 4 solo para tests (dev/build van por Next)
- **Testing**: Vitest 4 + Testing Library
- **Deploy**: Vercel
- **Package Manager**: pnpm 9

## Comandos

```bash
pnpm dev            # Desarrollo local (http://localhost:3000)
pnpm build          # Build de producción
pnpm lint           # ESLint
pnpm test           # Vitest watch
pnpm test:run       # Vitest run
pnpm test:coverage  # Coverage con thresholds
pnpm typecheck      # TypeScript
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

MIT — ver [LICENSE](./LICENSE). Copyright © 2026 Dozelix services.
