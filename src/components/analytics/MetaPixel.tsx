"use client"

import Script from "next/script"
import { useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { useAnalyticsConsent } from "./useAnalyticsConsent"

// Meta Pixel opt-in por entorno + consentimiento: sin
// NEXT_PUBLIC_META_PIXEL_ID no renderiza nada. El pixel ID es público
// (viaja en el HTML), pero vive en env para apagarlo sin tocar código.
// El evento `Lead` se dispara desde `track("lead_submit")` (src/lib/analytics.ts).
function pixelId(): string | undefined {
  const raw = (process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "").trim()
  return /^\d+$/.test(raw) ? raw : undefined
}

export function MetaPixel() {
  const enabled = useAnalyticsConsent()
  const PIXEL_ID = pixelId()
  const pathname = usePathname()
  const firstRender = useRef(true)

  // El snippet inline envía el PageView inicial; en soft navigations de
  // Next el documento no se recarga, así que cada ruta nueva manda el suyo.
  useEffect(() => {
    if (!enabled || !PIXEL_ID) return
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const w = window as unknown as { fbq?: (...args: unknown[]) => void }
    w.fbq?.("track", "PageView")
  }, [pathname, enabled, PIXEL_ID])

  if (!enabled || !PIXEL_ID) return null

  return (
    <>
      <Script src="https://connect.facebook.net/en_US/fbevents.js" strategy="afterInteractive" />
      <Script id="meta-pixel-init" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${PIXEL_ID}');fbq('track','PageView');`}
      </Script>
    </>
  )
}
