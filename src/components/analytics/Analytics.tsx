"use client"

import Script from "next/script"
import { useEffect, useState } from "react"

const STORAGE_KEY = "dozelix:consent"

type Consent = { analytics: boolean; decided: boolean }

export function Analytics() {
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const check = () => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        if (!raw) {
          setEnabled(false)
          return
        }
        const c = JSON.parse(raw) as Consent
        setEnabled(!!c.analytics && !!c.decided)
      } catch {
        setEnabled(false)
      }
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
