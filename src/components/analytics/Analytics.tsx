"use client"

import Script from "next/script"
import { useEffect, useState } from "react"
import { STORAGE_KEY, readConsent } from "@/lib/consent"

export function Analytics() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const check = () => {
      const c = readConsent()
      setEnabled(!!c?.analytics && !!c?.decided)
    }
    check()
    const onConsent = () => check()
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) check()
    }
    window.addEventListener("dozelix:consent", onConsent as EventListener)
    window.addEventListener("storage", onStorage)
    // also listen custom booking successful for conversion
    return () => {
      window.removeEventListener("dozelix:consent", onConsent as EventListener)
      window.removeEventListener("storage", onStorage)
    }
  }, [])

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
