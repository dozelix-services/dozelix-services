"use client"

import { useEffect, useState, type ReactNode } from "react"
import { getCalApi } from "@calcom/embed-react"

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
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    ;(async function () {
      try {
        const cal = await getCalApi({ namespace })
        cal("ui", {
          cssVarsPerTheme: {
            light: { "cal-brand": "#C4AC7E" },
            dark: { "cal-brand": "#C4AC7E" },
          },
          hideEventTypeDetails: false,
          layout: "month_view",
        })
        // Track Cal interactions via custom event when available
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
        if (mounted) setLoading(false)
      }
    })()
    return () => {
      mounted = false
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
    >
      {children}
    </span>
  )
}
