"use client"

import Link from "next/link"
import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { Home, Zap, Code2, Building2, MessageSquare } from "lucide-react"
import { handleSameRouteClick } from "@/lib/scroll-top"
import {
  createStableBottomState,
  nextStableBottomState,
  type BottomViewportSample,
  type StableBottomState,
} from "@/lib/stable-bottom"

const navItems = [
  { label: "Portafolio", href: "/portafolio", icon: Code2 },
  { label: "Servicios", href: "/servicios", icon: Zap },
  { label: "Inicio", href: "/", icon: Home },
  { label: "Empresa", href: "/empresa", icon: Building2 },
  { label: "Contacto", href: "/contacto", icon: MessageSquare },
]

export function MobileBottomNav() {
  const pathname = usePathname()

  // Fija en pantalla durante la animación de la toolbar móvil (ticket 0005):
  // Chrome Android redimensiona transitoriamente el layout viewport al
  // mostrar/ocultar la toolbar y un `fixed bottom-0` sigue ese movimiento
  // (el giggle). Se publica la contra-corrección en
  // `--stable-bottom-correction` para esta nav y para las barras fijas
  // inferiores apiladas (StickyMobileCTA, CookieBanner). Lógica pura y
  // testeada en lib/stable-bottom.ts. Solo pointer grueso (teléfonos):
  // en escritorio el viewport no tiene toolbar dinámica y no se toca nada.
  useEffect(() => {
    const vv = window.visualViewport
    if (!vv || !window.matchMedia("(pointer: coarse)").matches) return

    const sample = (): BottomViewportSample => ({
      innerHeight: window.innerHeight,
      innerWidth: window.innerWidth,
      offsetTop: vv.offsetTop,
      scale: vv.scale,
    })

    let state: StableBottomState = createStableBottomState(sample())
    let raf = 0
    let applied = 0

    const apply = () => {
      raf = 0
      state = nextStableBottomState(state, sample())
      if (state.correction !== applied) {
        applied = state.correction
        document.documentElement.style.setProperty(
          "--stable-bottom-correction",
          `${state.correction}px`,
        )
      }
    }
    const onChange = () => {
      if (!raf) raf = window.requestAnimationFrame(apply)
    }

    vv.addEventListener("resize", onChange)
    vv.addEventListener("scroll", onChange)
    window.addEventListener("resize", onChange)
    window.addEventListener("orientationchange", onChange)
    return () => {
      vv.removeEventListener("resize", onChange)
      vv.removeEventListener("scroll", onChange)
      window.removeEventListener("resize", onChange)
      window.removeEventListener("orientationchange", onChange)
      if (raf) window.cancelAnimationFrame(raf)
      document.documentElement.style.removeProperty("--stable-bottom-correction")
    }
  }, [])

  const isItemActive = (href: string) => {
    return pathname === href
  }

  return (
    <nav
      id="mobile-nav"
      aria-label="Navegación móvil inferior"
      // Sin transition sobre transform a propósito: la corrección se aplica
      // por frame siguiendo al viewport; animarla crearía un lag visible.
      style={{ transform: "translateY(var(--stable-bottom-correction, 0px))" }}
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background border-t border-border px-2 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] flex items-center justify-around"
    >
      {navItems.map((item) => {
        const Icon = item.icon
        const active = isItemActive(item.href)
        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={(e) => handleSameRouteClick(e, pathname, item.href)}
            aria-current={active ? "page" : undefined}
            className={`flex flex-col items-center justify-center py-1 px-2 min-w-[56px] min-h-[48px] rounded-md transition-[color,background-color] duration-150 ${
              active
                ? "text-secondary-strong font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <div
              className={`p-1 rounded-md ${
                active ? "bg-secondary/15 text-secondary-strong" : "bg-transparent"
              }`}
            >
              <Icon className="size-5" />
            </div>
            <span className="text-[11px] tracking-tight mt-0.5 font-medium">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
