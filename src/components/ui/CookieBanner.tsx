"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { X } from "lucide-react"

type Consent = {
  necessary: true
  analytics: boolean
  decided: boolean
}

const STORAGE_KEY = "dozelix:consent"

function readConsent(): Consent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return null
    return JSON.parse(raw) as Consent
  } catch {
    return null
  }
}

function writeConsent(c: Consent) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(c))
  // dispatch event for Analytics listener
  window.dispatchEvent(new CustomEvent("dozelix:consent", { detail: c }))
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const [customize, setCustomize] = useState(false)
  const [analytics, setAnalytics] = useState(false)

  useEffect(() => {
    const existing = readConsent()
    if (!existing?.decided) {
      // small delay to avoid CLS on load
      const t = setTimeout(() => setVisible(true), 800)
      return () => clearTimeout(t)
    }
  }, [])

  const acceptAll = () => {
    const c: Consent = { necessary: true, analytics: true, decided: true }
    writeConsent(c)
    setVisible(false)
  }

  const rejectAll = () => {
    const c: Consent = { necessary: true, analytics: false, decided: true }
    writeConsent(c)
    setVisible(false)
  }

  const saveCustom = () => {
    const c: Consent = { necessary: true, analytics, decided: true }
    writeConsent(c)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Aviso de cookies"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-md shadow-[0_-8px_30px_rgba(0,0,0,0.12)] md:bottom-4 md:left-4 md:right-auto md:max-w-[520px] md:rounded-3xl md:border"
    >
      <div className="p-5 sm:p-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <h2 className="text-sm font-bold text-foreground">Usamos cookies esenciales</h2>
          <button
            onClick={rejectAll}
            aria-label="Cerrar aviso de cookies"
            className="rounded-full p-1.5 hover:bg-muted text-muted-foreground"
          >
            <X className="size-4" />
          </button>
        </div>

        <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
          Usamos cookies necesarias para que el sitio y el agendamiento con{" "}
          <span className="font-medium text-foreground">Cal.com</span> funcionen. Las analíticas
          (Plausible, cookieless) solo se activan si aceptas. Lee nuestra{" "}
          <Link href="/privacidad" className="text-primary hover:underline font-medium">
            Política de Privacidad
          </Link>{" "}
          y <Link href="/terminos" className="text-primary hover:underline font-medium">Términos</Link>. Sede: Concepción, Chile.
        </p>

        {!customize ? (
          <div className="flex flex-col sm:flex-row gap-2">
            <Button onClick={acceptAll} size="sm" className="w-full sm:w-auto">
              Aceptar todo
            </Button>
            <Button onClick={rejectAll} variant="outline" size="sm" className="w-full sm:w-auto">
              Rechazar analíticas
            </Button>
            <Button
              onClick={() => setCustomize(true)}
              variant="ghost"
              size="sm"
              className="w-full sm:w-auto"
              aria-expanded={customize}
            >
              Personalizar
            </Button>
          </div>
        ) : (
          <div className="space-y-4 border-t border-border/60 pt-4">
            <label className="flex items-start gap-3 text-sm">
              <input type="checkbox" checked disabled className="mt-1 accent-primary" aria-label="Cookies necesarias siempre activas" />
              <span className="flex-1">
                <span className="font-semibold text-foreground block">Necesarias</span>
                <span className="text-xs text-muted-foreground">Imprescindibles para navegación y Cal.com. Siempre activas (ISO/IEC 27001).</span>
              </span>
            </label>
            <label className="flex items-start gap-3 text-sm">
              <input
                type="checkbox"
                checked={analytics}
                onChange={(e) => setAnalytics(e.target.checked)}
                className="mt-1 accent-primary"
                aria-label="Activar cookies analíticas"
              />
              <span className="flex-1">
                <span className="font-semibold text-foreground block">Analíticas (Plausible, sin cookies)</span>
                <span className="text-xs text-muted-foreground">Métricas anónimas para mejorar la landing. Sin identificación personal.</span>
              </span>
            </label>
            <div className="flex gap-2">
              <Button onClick={saveCustom} size="sm" className="flex-1">
                Guardar preferencias
              </Button>
              <Button onClick={() => setCustomize(false)} variant="ghost" size="sm">
                Volver
              </Button>
            </div>
          </div>
        )}

        <p className="text-[11px] text-muted-foreground">
          Gestionamos consentimiento según Ley 19.628 y principios ISO/IEC 27701. Puedes cambiarlo borrando `localStorage` clave `{STORAGE_KEY}`.
        </p>
      </div>
    </div>
  )
}
