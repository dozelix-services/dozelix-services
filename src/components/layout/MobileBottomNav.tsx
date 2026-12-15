"use client"

import Link from "next/link"
import { useEffect } from "react"
import { usePathname } from "next/navigation"
import { Home, Zap, Code2, Building2, MessageSquare } from "lucide-react"
import { handleSameRouteClick } from "@/lib/scroll-top"
import {
  createStableBottomState,
  nextStableBottomState,
  type StableBottomMode,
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
  // al hacer scroll el layout viewport cambia de alto entre svh y lvh sin
  // que el borde superior se desplace en sincronía, y un `fixed bottom-0`
  // sigue ese movimiento (el giggle). Se publica la contra-corrección en
  // `--stable-bottom-correction` para esta nav y para las barras fijas
  // inferiores apiladas (StickyMobileCTA, CookieBanner). Lógica pura y
  // testeada en lib/stable-bottom.ts: Chrome Android usa la cota asentada
  // vigente (bound); iOS Safari y Firefox, cuyo viewport cambia continuo,
  // usan la banda muerta [svh, lvh]. Solo pointer grueso (teléfonos): en
  // escritorio el viewport no tiene toolbar dinámica y no se toca nada.
  useEffect(() => {
    const vv = window.visualViewport
    if (!vv || !window.matchMedia("(pointer: coarse)").matches) return

    const ua = navigator.userAgent
    const isIOS =
      /iPhone|iPad|iPod/.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
    const mode: StableBottomMode = isIOS || /Firefox/.test(ua) ? "deadband" : "bound"

    // Límites de la banda: altos asentados con toolbar visible/oculta,
    // medidos con las unidades CSS svh/lvh (constantes del navegador).
    const probeBounds = () => {
      const measure = (unit: "svh" | "lvh") => {
        const el = document.createElement("div")
        el.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;height:100${unit}`
        document.body.appendChild(el)
        const h = el.getBoundingClientRect().height
        el.remove()
        return h
      }
      return { smallHeight: measure("svh"), largeHeight: measure("lvh") }
    }

    let bounds = probeBounds()
    // Sin banda distinguible (emulación, escritorio táctil, navegador sin
    // svh/lvh): el comportamiento nativo ya es el correcto, no instalar.
    if (Math.abs(bounds.largeHeight - bounds.smallHeight) < 1) return

    let lastWidth = window.innerWidth
    let raf = 0
    let reprobeTimer = 0
    let applied = 0
    let state = createStableBottomState()

    const apply = () => {
      raf = 0
      // Rotación o resize de ancho: los límites dependen del ancho.
      if (Math.abs(window.innerWidth - lastWidth) > 1) {
        lastWidth = window.innerWidth
        bounds = probeBounds()
      }
      state = nextStableBottomState(
        state,
        {
          innerHeight: window.innerHeight,
          smallHeight: bounds.smallHeight,
          largeHeight: bounds.largeHeight,
          scale: vv.scale,
          keyboardGap: window.innerHeight - vv.height - vv.offsetTop,
        },
        mode,
      )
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
      // Resize genuino sostenido (ventana, rotación): re-medir la banda
      // cuando el alto lleve ~250 ms quieto, no durante el gesto.
      window.clearTimeout(reprobeTimer)
      reprobeTimer = window.setTimeout(() => {
        bounds = probeBounds()
        lastWidth = window.innerWidth
        apply()
      }, 250)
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
      window.clearTimeout(reprobeTimer)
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
      // Padding inferior fijo (sin env(safe-area)): ese inset cambia con la
      // toolbar en Chrome Android y desplazaría el contenido de la barra;
      // el layout viewport ya excluye el área del gesto del navegador.
      style={{ transform: "translateY(var(--stable-bottom-correction, 0px))" }}
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background border-t border-border px-2 pt-1.5 pb-1.5 flex items-center justify-around"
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
