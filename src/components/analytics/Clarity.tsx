"use client"

import Script from "next/script"
import { useAnalyticsConsent } from "./useAnalyticsConsent"

// Microsoft Clarity opt-in por entorno + consentimiento: sin
// NEXT_PUBLIC_CLARITY_PROJECT_ID no renderiza nada. El project ID es
// público (viaja en el HTML), pero vive en env para apagarlo sin tocar
// código. Clarity detecta solo las navegaciones SPA: no necesita efecto
// por ruta como GA4/Meta.
function projectId(): string | undefined {
  const raw = (process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID ?? "").trim()
  return /^[A-Za-z0-9]+$/.test(raw) ? raw : undefined
}

export function Clarity() {
  const enabled = useAnalyticsConsent()
  const PROJECT_ID = projectId()

  if (!enabled || !PROJECT_ID) return null

  return (
    <Script id="clarity-init" strategy="afterInteractive">
      {`(function(c,l,a,r,i){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};var t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;var y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${PROJECT_ID}");`}
    </Script>
  )
}
