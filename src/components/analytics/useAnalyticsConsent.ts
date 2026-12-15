import { useEffect, useState } from "react"
import { STORAGE_KEY, readConsent } from "@/lib/consent"

/**
 * `true` solo si el visitante ya decidió y aceptó analytics
 * (`dozelix:consent` con `analytics:true` + `decided:true`).
 * Lo comparten Plausible y los loaders opt-in (GA4, Clarity, Meta Pixel):
 * sin esta señal, ningún script de tracking se carga.
 */
export function useAnalyticsConsent(): boolean {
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
    return () => {
      window.removeEventListener("dozelix:consent", onConsent as EventListener)
      window.removeEventListener("storage", onStorage)
    }
  }, [])

  return enabled
}
