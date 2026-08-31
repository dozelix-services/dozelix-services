"use client"

import { useEffect, useRef, useState } from "react"

type Options = {
  once?: boolean
  threshold?: number
  rootMargin?: string
}

export function useInView<T extends HTMLElement>({
  once = true,
  threshold = 0.15,
  rootMargin = "0px 0px -10% 0px",
}: Options = {}) {
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // SSR / fallback sin IO
    if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
      setInView(true)
      return
    }

    // respeta reduced motion: revelar inmediato
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [once, threshold, rootMargin])

  return { ref, inView } as const
}
