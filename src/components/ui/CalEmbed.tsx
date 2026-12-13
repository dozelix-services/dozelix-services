"use client"

import { useCallback, useRef, useState, type ReactNode } from "react"

interface CalPopupProps {
  calLink?: string
  namespace?: string
  children?: ReactNode
}

export function CalPopup({
  calLink = "dozelix/reunion",
  namespace = "reunion",
  children,
}: CalPopupProps) {
  const [loading, setLoading] = useState(false)
  const loadedRef = useRef(false)

  const ensureCal = useCallback(async () => {
    if (loadedRef.current) return
    loadedRef.current = true
    setLoading(true)
    try {
      const { getCalApi } = await import("@calcom/embed-react")
      const cal = await getCalApi({ namespace })
      // El embed sigue el tema activo de la página (clase .dark en <html>)
      cal("ui", {
        theme: document.documentElement.classList.contains("dark") ? "dark" : "light",
        cssVarsPerTheme: {
          light: { "cal-brand": "#2455db" },
          dark: { "cal-brand": "#2455db" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      })
      ;(cal as unknown as (a: string, b: unknown) => void)("on", {
        action: "bookingSuccessful",
        callback: () => {
          try {
            window.dispatchEvent(new CustomEvent("dozelix:bookingSuccessful"))
            setTimeout(() => {
              if (window.location.pathname !== "/gracias") {
                window.location.href = "/gracias"
              }
            }, 300)
          } catch {}
          const w = window as unknown as { plausible?: (event: string, opts?: unknown) => void }
          w.plausible?.("conversion-cal-booking")
        },
      })
    } finally {
      setLoading(false)
    }
  }, [namespace])

  return (
    <span
      data-cal-namespace={namespace}
      data-cal-link={calLink}
      data-cal-config={JSON.stringify({
        layout: "month_view",
        useSlotsViewOnSmallScreen: "true",
      })}
      className="w-full sm:w-auto"
      aria-busy={loading}
      aria-live="polite"
      onPointerEnter={ensureCal}
      onFocusCapture={ensureCal}
      onClickCapture={ensureCal}
    >
      {children}
    </span>
  )
}
