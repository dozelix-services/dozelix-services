"use client"

import { useEffect, type ReactNode } from "react"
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
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace })
      cal("ui", {
        cssVarsPerTheme: {
          light: { "cal-brand": "#C4AC7E" },
          dark: { "cal-brand": "#C4AC7E" },
        },
        hideEventTypeDetails: false,
        layout: "month_view",
      })
    })()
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
    >
      {children}
    </span>
  )
}
