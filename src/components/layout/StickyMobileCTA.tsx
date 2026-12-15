"use client"

import { Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CalPopup } from "@/components/ui/CalEmbed"
import { track } from "@/lib/analytics"
import { useState, useEffect } from "react"

/**
 * Visible solo tras pasar el hero (home, vía IntersectionObserver sobre
 * #hero-sentinel) o el 50% del scroll (resto de páginas, fallback medido
 * una sola vez y con setState solo si el booleano cambia).
 */
function usePastHeroVisible(fraction = 0.5) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const sentinel = document.getElementById("hero-sentinel")
    if (sentinel && "IntersectionObserver" in window) {
      const io = new IntersectionObserver(([entry]) => {
        setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0)
      })
      io.observe(sentinel)
      return () => io.disconnect()
    }

    let max = 0
    let last = false
    let raf = 0
    const measure = () => {
      max = document.documentElement.scrollHeight - window.innerHeight
    }
    const check = () => {
      raf = 0
      const next = max > 0 && window.scrollY > max * fraction
      if (next !== last) {
        last = next
        setVisible(next)
      }
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(check)
    }
    const onResize = () => {
      measure()
      check()
    }
    measure()
    check()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onResize)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onResize)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [fraction])

  return visible
}

export function StickyMobileCTA() {
  const visible = usePastHeroVisible(0.5)

  useEffect(() => {
    // El CTA flota justo sobre la nav inferior real (altura + safe-area del dispositivo)
    const syncOffset = () => {
      const nav = document.getElementById("mobile-nav")
      const bottom = nav ? Math.ceil(nav.getBoundingClientRect().height) : 64
      document.documentElement.style.setProperty("--sticky-cta-bottom", `${bottom}px`)
    }
    syncOffset()
    window.addEventListener("resize", syncOffset)
    window.addEventListener("orientationchange", syncOffset)
    return () => {
      window.removeEventListener("resize", syncOffset)
      window.removeEventListener("orientationchange", syncOffset)
    }
  }, [])

  return (
    <div
      // La corrección inferior compartida (ticket 0005) mueve este CTA junto
      // a la nav durante el resize transitorio de la toolbar: nunca se separan.
      // Resta a propósito: la corrección es un translateY (negativo = subir);
      // vía `bottom`, subir es *aumentar* el offset, signo opuesto al transform.
      className={`md:hidden fixed bottom-[calc(var(--sticky-cta-bottom,64px)_-_var(--stable-bottom-correction,0px))] left-0 right-0 z-30 border-t border-border bg-background px-4 py-3 transition-transform duration-300 ${visible ? "translate-y-0" : "translate-y-[200%] pointer-events-none"}`}
      role="region"
      aria-label="Llamada a la acción principal"
    >
      <CalPopup>
        <Button
          size="lg"
          className="w-full gap-2"
          aria-label="Agendar asesoría gratis con Cal.com"
          onClick={() => track("cta_cal_click")}
        >
          <Calendar className="size-4" />
          Agendar asesoría gratis
          <ArrowRight className="size-4" />
        </Button>
      </CalPopup>
      <p className="text-xs text-center text-muted-foreground mt-1.5">
        Sin compromiso · Concepción, Chile
      </p>
    </div>
  )
}
