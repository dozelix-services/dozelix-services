"use client"

import { Button, type ButtonProps } from "./button"
import { track, type AnalyticsEvent } from "@/lib/analytics"

type TrackingButtonProps = ButtonProps & { event: AnalyticsEvent }

/**
 * Isla cliente mínima: botón con tracking de clic.
 * Permite que el componente padre siga siendo Server Component.
 */
export function TrackingButton({ event, onClick, ...props }: TrackingButtonProps) {
  return (
    <Button
      {...props}
      onClick={(e) => {
        track(event)
        onClick?.(e)
      }}
    />
  )
}
