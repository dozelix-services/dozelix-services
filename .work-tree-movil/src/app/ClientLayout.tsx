"use client"

import { Suspense, useEffect, useState, useCallback } from "react"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { MobileBottomNav } from "@/components/layout/MobileBottomNav"
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat"

function NavbarSkeleton() {
  return (
    <header role="status" aria-label="Cargando navegación" className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="h-6 w-32 rounded bg-muted animate-pulse" />
        <div className="hidden md:flex gap-6">
          <div className="h-4 w-16 rounded bg-muted animate-pulse" />
          <div className="h-4 w-16 rounded bg-muted animate-pulse" />
          <div className="h-4 w-16 rounded bg-muted animate-pulse" />
        </div>
        <div className="h-9 w-9 rounded-full bg-muted animate-pulse" />
      </div>
    </header>
  )
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    try {
      const stored = localStorage.getItem("theme")
      if (stored) {
        setIsDark(stored === "dark")
      } else {
        setIsDark(window.matchMedia("(prefers-color-scheme: dark)").matches)
      }
    } catch {
      // ignore iframe storage restrictions
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", isDark)
    root.style.colorScheme = isDark ? "dark" : "light"
    try {
      localStorage.setItem("theme", isDark ? "dark" : "light")
    } catch {
      // ignore iframe storage restrictions
    }
  }, [isDark])

  useEffect(() => {
    if (typeof window === "undefined") return
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")

    const handleChange = (e: MediaQueryListEvent) => {
      try {
        const stored = localStorage.getItem("theme")
        if (!stored) {
          setIsDark(e.matches)
        }
      } catch {
        // ignore iframe storage restrictions
      }
    }

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  const toggleTheme = useCallback(() => setIsDark((prev) => !prev), [])

  return (
    <div className="min-h-screen flex flex-col pb-16 md:pb-0">
      <Suspense fallback={<NavbarSkeleton />}>
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      </Suspense>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <MobileBottomNav />
      <WhatsAppFloat />
    </div>
  )
}
