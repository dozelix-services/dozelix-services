"use client"

import type { ReactNode } from "react"
import Link from "next/link"
import { buttonVariants, type ButtonProps } from "./button"
import { track, type AnalyticsEvent } from "@/lib/analytics"
import { cn } from "@/lib/utils"

interface TrackLinkProps {
  href: string
  event: AnalyticsEvent
  variant?: ButtonProps["variant"]
  size?: ButtonProps["size"]
  className?: string
  children: ReactNode
}

/**
 * Isla cliente mínima: link con estilo de botón + tracking de clic.
 * Permite que el componente padre siga siendo Server Component.
 */
export function TrackLink({ href, event, variant, size, className, children }: TrackLinkProps) {
  return (
    <Link
      href={href}
      onClick={() => track(event)}
      className={cn(buttonVariants({ variant, size, className }))}
    >
      {children}
    </Link>
  )
}
