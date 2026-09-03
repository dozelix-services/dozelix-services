"use client"

import { Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CalPopup } from "@/components/ui/CalEmbed"
import { track } from "@/lib/analytics"
import { useState, useEffect } from "react"

/**
 * Visible solo desde mitad de página: el CTA aparece cuando el usuario
 * ya exploró contenido (scroll > 50% del recorrido), no al salir del hero.
 */
function useMidPageVisible(fraction = 0.5) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    let raf = 0
    const check = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setVisible(max > 0 && window.scrollY > max * fraction)
    }
    const onScroll = () => {
      if (raf) return
      raf = window.requestAnimationFrame(check)
    }
    check()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [fraction])

  return visible
}

export function StickyMobileCTA() {
  const visible = useMidPageVisible(0.5)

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
      className={`md:hidden fixed bottom-[var(--sticky-cta-bottom,64px)] left-0 right-0 z-30 border-t border-border/40 bg-background/60 backdrop-blur-xl px-4 py-3 shadow-[0_-8px_32px_rgba(0,0,0,0.10)] transition-all duration-300 ${visible ? "translate-y-0" : "translate-y-[120%] pointer-events-none"}`}
      role="region"
      aria-label="Llamada a la acción principal"
    >
      <CalPopup>
        <Button
          size="lg"
          className="w-full gap-2 shadow-md"
          aria-label="Agendar asesoría gratis con Cal.com"
          onClick={() => track("cta_cal_click")}
        >
          <Calendar className="size-4" />
          Agendar asesoría gratis
          <ArrowRight className="size-4" />
        </Button>
      </CalPopup>
      <p className="text-[10px] text-center text-muted-foreground mt-1.5">
        Sin compromiso · Concepción, Chile
      </p>
    </div>
  )
}
