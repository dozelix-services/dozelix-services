"use client"

import { useEffect, useRef, useState } from "react"

type Options = {
  once?: boolean
  threshold?: number
  rootMargin?: string
}

type Listener = (inView: boolean) => void

interface Registration {
  listener: Listener
  once: boolean
}

interface SharedEntry {
  observer: IntersectionObserver
  targets: Map<Element, Set<Registration>>
}

/**
 * Un observer compartido por combinación threshold|rootMargin.
 * Antes: un IntersectionObserver por instancia de Reveal (~13 en home).
 */
const shared = new Map<string, SharedEntry>()

function subscribe(el: Element, options: Required<Options>, listener: Listener): () => void {
  const key = `${options.threshold}|${options.rootMargin}`
  let entry = shared.get(key)

  if (!entry) {
    const targets = new Map<Element, Set<Registration>>()
    let observer: IntersectionObserver
    observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const regs = targets.get(e.target)
          if (!regs) continue
          for (const reg of [...regs]) {
            if (e.isIntersecting) {
              reg.listener(true)
              if (reg.once) regs.delete(reg)
            } else if (!reg.once) {
              reg.listener(false)
            }
          }
          if (regs.size === 0) {
            observer.unobserve(e.target)
            targets.delete(e.target)
          }
        }
        if (targets.size === 0) {
          observer.disconnect()
          shared.delete(key)
        }
      },
      { threshold: options.threshold, rootMargin: options.rootMargin }
    )
    entry = { observer, targets }
    shared.set(key, entry)
  }

  const reg: Registration = { listener, once: options.once }
  let regs = entry.targets.get(el)
  if (!regs) {
    regs = new Set()
    entry.targets.set(el, regs)
    entry.observer.observe(el)
  }
  regs.add(reg)

  return () => {
    regs.delete(reg)
    if (regs.size === 0) {
      entry.observer.unobserve(el)
      entry.targets.delete(el)
      if (entry.targets.size === 0) {
        entry.observer.disconnect()
        shared.delete(key)
      }
    }
  }
}

export function useInView<T extends HTMLElement>(options: Options = {}) {
  const { once = true, threshold = 0.15, rootMargin = "0px 0px -10% 0px" } = options
  const ref = useRef<T | null>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // SSR / fallback sin IO o movimiento reducido: revelar inmediato
    if (
      typeof window === "undefined" ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setInView(true)
      return
    }

    return subscribe(el, { once, threshold, rootMargin }, setInView)
  }, [once, threshold, rootMargin])

  return { ref, inView } as const
}
