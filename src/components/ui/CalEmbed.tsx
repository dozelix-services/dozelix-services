"use client"

import { useEffect, type ReactNode } from "react"
import { getCalApi } from "@calcom/embed-react"

interface CalPopupProps {
  calLink?: string
  namespace?: string
  children?: ReactNode
}

export function CalPopup({
  calLink = "diavel-0jnv6d/reunion",
  namespace = "reunion",
  children,
}: CalPopupProps) {
  useEffect(() => {
    (async function () {
      const cal = await getCalApi({ namespace })
      cal("ui", {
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
        useSlotsViewOnSmallScreen: true,
        theme: "auto",
      })}
      className="w-full sm:w-auto"
    >
      {children}
    </span>
  )
}
