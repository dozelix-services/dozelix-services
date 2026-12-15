"use client"

import Script from "next/script"
import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { useAnalyticsConsent } from "./useAnalyticsConsent"

// GA4 (gtag.js) opt-in por entorno + consentimiento: sin
// NEXT_PUBLIC_GA_MEASUREMENT_ID (G-…) no renderiza nada. El ID es público
// (viaja en el HTML), pero vive en env para apagarlo sin tocar código.
// El guard de formato evita inyectar en el script inline un valor inválido.
function measurementId(): string | undefined {
  const raw = (process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID ?? "").trim()
  return /^G-[A-Z0-9]+$/i.test(raw) ? raw : undefined
}

export function GoogleAnalytics() {
  const enabled = useAnalyticsConsent()
  const MEASUREMENT_ID = measurementId()
  const pathname = usePathname()
  const firstRender = useRef(true)

  // Soft navigation de Next no recarga el documento: el page_view inicial lo
  // envía `gtag('config', …)`; los cambios de ruta siguientes se reportan acá.
  useEffect(() => {
    if (!enabled || !MEASUREMENT_ID) return
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const w = window as unknown as { gtag?: (...args: unknown[]) => void }
    w.gtag?.("config", MEASUREMENT_ID, { page_path: pathname })
  }, [pathname, enabled, MEASUREMENT_ID])

  if (!enabled || !MEASUREMENT_ID) return null

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`}
        strategy="afterInteractive"
      />
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments)}window.gtag=window.gtag||gtag;window.gtag('js',new Date());window.gtag('config','${MEASUREMENT_ID}');`}
      </Script>
    </>
  )
}
