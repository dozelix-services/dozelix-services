"use client"

import { useInView } from "@/hooks/useInView"
import { cn } from "@/lib/utils"
import type { ReactNode } from "react"

type RevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  threshold?: number
  as?: "div" | "section" | "article"
}

export function Reveal({ children, className, delay, threshold = 0.15, as = "div" }: RevealProps) {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold })
  const Tag = as as unknown as "div"

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      className={cn("reveal", inView && "in", className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  )
}
