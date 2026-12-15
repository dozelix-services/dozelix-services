"use client"

import Script from "next/script"
import { useAnalyticsConsent } from "./useAnalyticsConsent"

export function Analytics() {
  const enabled = useAnalyticsConsent()

  // Enable Plausible only if consent true. Domain is www.dozelix.cl
  // Plausible is cookieless; consent is still respected per GDPR lean.
  // If no consent yet, script not loaded.
  if (!enabled) return null

  return (
    <>
      <Script
        defer
        data-domain="www.dozelix.cl"
        src="https://plausible.io/js/script.js"
        strategy="afterInteractive"
      />
      <Script id="plausible-init" strategy="afterInteractive">
        {`window.plausible = window.plausible || function(){(window.plausible.q=window.plausible.q||[]).push(arguments)}`}
      </Script>
    </>
  )
}
