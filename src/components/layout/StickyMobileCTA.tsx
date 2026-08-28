"use client"

import Link from "next/link"
import { Calendar, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { CalPopup } from "@/components/ui/CalEmbed"
import { track } from "@/lib/analytics"

export function StickyMobileCTA() {
  return (
    <div
      className="md:hidden fixed bottom-16 left-0 right-0 z-30 border-t border-white/15 bg-background/60 backdrop-blur-xl px-4 py-3 shadow-[0_-8px_32px_rgba(0,0,0,0.10)] dark:bg-background/30 dark:border-white/10"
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

// Fallback link variant for non-JS or if Cal fails
export function StickyMobileCTALink() {
  return (
    <div className="md:hidden fixed bottom-16 left-0 right-0 z-30 border-t border-white/15 bg-background/60 backdrop-blur-xl px-4 py-3 dark:bg-background/30 dark:border-white/10">
      <Link href="/contacto" className="block">
        <Button size="lg" className="w-full gap-2">
          <Calendar className="size-4" />
          Agendar asesoría gratis
          <ArrowRight className="size-4" />
        </Button>
      </Link>
    </div>
  )
}
