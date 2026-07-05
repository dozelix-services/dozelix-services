# Plan de Rediseño — Portafolio → Diavel Services

Migrar la identidad visual del portafolio personal (`dozelix.github.io`) a Diavel Services (`web-services`), adaptada profesionalmente para el perfil PyME.

---

## Stack

- React 19 + Vite 8 + TypeScript
- Tailwind CSS 3.4 + shadcn/ui (Base UI Button)
- React Router v6
- Fuente: `@fontsource-variable/jetbrains-mono`

---

## Tokens de diseño

### Colores (CSS HSL → tailwind.config.js)

| Token | HSL | Puerto |
|-------|-----|--------|
| `--background` | `0 0% 4%` | `#0a0a0a` (portafolio black) |
| `--foreground` | `0 0% 91%` | `#e8e8e8` (portafolio white) |
| `--primary` | `130 100% 50%` | `#00ff41` (portafolio green) |
| `--primary-foreground` | `0 0% 4%` | `#0a0a0a` |
| `--secondary` | `190 100% 50%` | `#00e5ff` (portafolio cyan) |
| `--secondary-foreground` | `0 0% 4%` | `#0a0a0a` |
| `--muted` / `--border` | `0 0% 18%` | `#2d2d2d` (portafolio mid-gray) |
| `--muted-foreground` | `0 0% 60%` | `#999999` (portafolio muted) |
| `--card` / `--popover` | `0 0% 7%` | `#111111` (portafolio dark-gray) |
| `--destructive` | `0 100% 40%` | `#cc0000` (portafolio red) |
| `--ring` | `130 100% 50%` | `#00ff41` |
| `--radius` | `0` | Esquinas rectas |

### Font

```js
fontFamily: {
  mono: ['"JetBrains Mono"', 'monospace'],
  sans: ['"JetBrains Mono"', 'monospace'], // todo mono
}
```

### Border-radius global

```css
--radius: 0;
```

Sin sombras. Sin border-radius en cards, badges, containers ni secciones.

---

## Archivos a modificar (17)

### 1. `tailwind.config.js`
- Reemplazar colores slate/blues por paleta oscura (ver tabla arriba)
- `fontFamily.mono` y `fontFamily.sans` → `JetBrains Mono`
- `borderRadius` → `0`
- Eliminar `primary.hover` hardcodeado (`#1d4ed8`)
- `maxWidth.container` → `1200px`

### 2. `src/css/main.css`
- Reemplazar variables `:root` con los HSL de la tabla
- `@apply font-mono` en body
- `scroll-behavior: smooth`
- Opcional: `::selection` con verde

### 3. `src/components/ui/button.tsx`
Variantes CVA actualizadas:

| Variant | Clases |
|---------|--------|
| `default` | `bg-[#00ff41] text-[#0a0a0a] hover:opacity-85` |
| `outline` | `border-[#00ff41] text-[#00ff41] bg-transparent hover:bg-[#00ff41]/10` |
| `secondary` | `bg-[#00e5ff] text-[#0a0a0a] hover:opacity-85` |
| `ghost` | `text-[#e8e8e8] hover:bg-white/5` |
| `destructive` | `bg-[#cc0000]/10 text-[#cc0000] hover:bg-[#cc0000]/20` |
| `link` | `text-[#00ff41] underline-offset-4 hover:underline` |

Todos los tamaños mantienen su estructura actual (h-8, px-2.5, etc.).
Añadir en la base del `cva`: `font-mono text-xs uppercase tracking-[0.2em]`

### 4. `src/components/ui/Card.tsx`
```tsx
<div className="border border-[#2d2d2d] bg-[#111111] p-6 transition-colors duration-200 hover:border-[#00ff41]">
```
Sin `rounded-2xl`, sin `shadow-sm`, sin `bg-white`.

### 5. `src/components/ui/Badge.tsx`
```tsx
<span className="inline-flex border border-[#2d2d2d] bg-[#111111] px-3 py-1 font-mono text-xs font-normal uppercase tracking-[0.2em] text-[#999999]">
```
Sin `rounded-full`, sin `bg-slate-100`, sin `font-medium`.

### 6. `src/components/ui/Container.tsx`
```tsx
<div className="mx-auto w-full max-w-[1200px] px-6 lg:px-8">
```
Cambiar `max-w-7xl` → `max-w-[1200px]`.

### 7. `src/components/layout/BaseLayout.tsx`
```tsx
<div className="min-h-screen bg-[#0a0a0a] text-[#e8e8e8] font-mono">
```

### 8. `src/components/layout/Navbar.tsx`
- Fondo: `bg-[#0a0a0a]/80 backdrop-blur border-b border-[#2d2d2d]`
- Logo: `text-[#00ff41] font-mono text-sm tracking-[0.2em] uppercase`
- Links: `font-mono text-xs uppercase tracking-[0.15em] text-[#999999] hover:text-[#00ff41] transition-colors`
- Link activo: `text-[#00ff41]`
- Gap entre links: `gap-8` (portafolio usa 32px)

### 9. `src/components/layout/Footer.tsx`
- Fondo: `bg-[#0a0a0a] border-t border-[#2d2d2d]`
- Texto: `text-xs text-[#999999] font-mono`
- Layout: `flex flex-col gap-2 py-8 sm:flex-row sm:items-center sm:justify-between`

### 10. `src/components/sections/Hero.tsx`
Sección completa rediseñada. Estructura:

```tsx
<section className="bg-[#0a0a0a]">
  <Container className="py-32">
    <div className="space-y-6">
      <Badge> {/* ver badge redesign */} </Badge>
      <h1 className="font-mono text-5xl font-bold tracking-tight sm:text-7xl text-[#e8e8e8]">
        {/* GlitchText opcional, o texto directo */}
      </h1>
      {/* TypeWriter con description */}
      <p className="max-w-xl text-base text-[#999999] font-mono">
        {/* TypeWriter text */}
      </p>
      <div className="flex flex-wrap gap-3">
        <Button>Ver servicios</Button>
        <Button variant="outline">Hablemos</Button>
      </div>
    </div>
  </Container>
</section>
```

Si se implementa TypeWriter:
- `<p className="font-mono text-base text-[#999999]">` conteniendo el component TypeWriter
- Cursor: `inline-block w-[10px] h-[1em] bg-[#00ff41] ml-0.5 animate-blink`
- `@keyframes blink { 50% { opacity: 0 } }`

### 11. `src/components/sections/ServiceCard.tsx`
Mantiene estructura actual pero renderiza con el nuevo `<Card>`. Sin cambios de interfaz.

### 12. `src/components/sections/CTA.tsx`
```tsx
<section className="border-t border-[#2d2d2d] bg-[#0a0a0a] py-20">
  <Container className="border border-[#2d2d2d] bg-[#111111] p-10 text-center">
    <h2 className="font-mono text-3xl font-semibold text-[#e8e8e8]">...</h2>
    <p className="mx-auto mt-4 max-w-2xl text-[#999999] font-mono">...</p>
    <div className="mt-8 flex justify-center">
      <Button>Contactar</Button>
    </div>
  </Container>
</section>
```

### 13. `src/components/sections/CaseStudyPreview.tsx`
Misma estructura, renderiza con nuevo `<Card>`. Sin cambios de interfaz.

### 14. `src/pages/Home.tsx`
Convertir en landing scroll:

```tsx
export function Home() {
  return (
    <>
      <Hero />           {/* con TypeWriter */}
      <ServicesPreview /> {/* 2-3 service cards en grilla */}
      <CaseStudiesPreview /> {/* 2 case study previews */}
      <CTA />
    </>
  )
}
```

- `ServicesPreview`: componente inline o separado, grilla `grid gap-6 md:grid-cols-2` con ServiceCards
- `CaseStudiesPreview`: similar con CaseStudyPreviews
- Cada preview tiene un `<Link to="/servicios">Ver todos →</Link>` con estilo `text-link`

### 15. `src/pages/Servicios.tsx`
- Importar data real desde `data/services.ts`
- Título de sección con `<SectionTitle>`
- Grilla de ServiceCards

### 16. `src/pages/SobreMi.tsx`
Layout 2 columnas tipo AboutSection del portafolio:
```tsx
<section>
  <Container className="py-20">
    <SectionTitle>Sobre mí</SectionTitle>
    <div className="grid gap-12 md:grid-cols-2">
      <div> {/* Bio text */} </div>
      <div> {/* Detalles en filas (email, ubicación, rol, etc.) */} </div>
    </div>
  </Container>
</section>
```
Cada fila de detalle: `border-b border-[#2d2d2d] py-3` con label y valor.

### 17. `src/pages/Contacto.tsx`
Layout 2 columnas:
```tsx
<section>
  <Container className="py-20">
    <SectionTitle>Contacto</SectionTitle>
    <div className="grid gap-12 md:grid-cols-2 items-center">
      <div> {/* Texto intro + botón */} </div>
      <div> {/* Grilla 2x2 de contact cards con íconos (lucide-react) */} </div>
    </div>
  </Container>
</section>
```
Contact cards: `border border-[#2d2d2d] p-5 hover:border-[#00ff41] transition-colors` con icono + label.

---

## Archivos a crear (2)

### 18. `src/components/sections/SectionTitle.tsx`

```tsx
type Props = { children: ReactNode; accent?: string }

export function SectionTitle({ children, accent = '#00ff41' }: Props) {
  return (
    <div className="flex items-center gap-4 mb-10">
      <div className="w-8 h-0.5" style={{ backgroundColor: accent }} />
      <span className="font-mono text-xs uppercase tracking-[0.3em] text-[#999999]">
        {children}
      </span>
    </div>
  )
}
```

### 19. `src/components/ui/TypeWriter.tsx`

Basado en el del portafolio:

```tsx
'use client'
import { useState, useEffect } from 'react'

type Props = {
  text: string
  speed?: number
  onDone?: () => void
}

export function TypeWriter({ text, speed = 40, onDone }: Props) {
  const [displayed, setDisplayed] = useState('')

  useEffect(() => {
    let i = 0
    setDisplayed('')
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1))
      i++
      if (i >= text.length) {
        clearInterval(interval)
        onDone?.()
      }
    }, speed)
    return () => clearInterval(interval)
  }, [text, speed, onDone])

  return (
    <span>
      {displayed}
      <span className="inline-block w-[10px] h-[1em] bg-[#00ff41] ml-0.5 animate-blink" />
    </span>
  )
}
```

Requiere `@keyframes blink` en `main.css`:
```css
@keyframes blink { 50% { opacity: 0; } }
.animate-blink { animation: blink 0.7s step-end infinite; }
```

---

## Archivos de data a actualizar (3)

### 20. `src/data/site.ts`
Unificar con info del portafolio (`data/site.js`):
- Redes: GitHub, LinkedIn, Email (desde portafolio)
- Bio personal
- Taglines y descripciones

### 21. `src/data/services.ts`
Unificar servicios con los del portafolio si aplica.

### 22. `src/data/caseStudies.ts`
Unificar con proyectos del portafolio (`data/projects.js`):
- ALTAGAMA, EduPlatform, etc.

---

## Dependencias

```bash
pnpm add @fontsource-variable/jetbrains-mono
```

Importar en `main.tsx` o `main.css`:
```tsx
import '@fontsource-variable/jetbrains-mono'
```

---

## No tocar

- React Router (BrowserRouter, Routes, Route, Outlet, Link)
- Vite config (`vite.config.ts`)
- `src/lib/utils.ts` (cn utility)
- `@base-ui/react` button primitive
- `lucide-react` (íconos ya disponibles)
- `@emailjs/browser` (ya instalado)
- `postcss.config.js`
- `vercel.json`

---

## Orden de ejecución sugerido

1. Instalar `@fontsource-variable/jetbrains-mono` e importarlo
2. Actualizar `tailwind.config.js` (colores, font, radius)
3. Actualizar `src/css/main.css` (variables HSL, estilos base, keyframes blink)
4. Rediseñar componentes UI: Button → Card → Badge → Container
5. Rediseñar layout: BaseLayout → Navbar → Footer
6. Crear SectionTitle y TypeWriter
7. Rediseñar sections: Hero → ServiceCard → CTA → CaseStudyPreview
8. Actualizar páginas: Home → Servicios → SobreMi → Contacto
9. Unificar data files
10. Verificar build: `pnpm run build`
