"use client"

import { Suspense, useEffect, useState, useCallback } from "react"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat"

function getInitialTheme(): boolean {
  if (typeof window === "undefined") return true
  const stored = localStorage.getItem("theme")
  if (stored) return stored === "dark"
  return window.matchMedia("(prefers-color-scheme: dark)").matches
}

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
  const [isDark, setIsDark] = useState(getInitialTheme)

  useEffect(() => {
    const root = document.documentElement
    root.classList.toggle("dark", isDark)
    root.style.colorScheme = isDark ? "dark" : "light"
    localStorage.setItem("theme", isDark ? "dark" : "light")
  }, [isDark])

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")

    const handleChange = (e: MediaQueryListEvent) => {
      const stored = localStorage.getItem("theme")
      if (!stored) {
        setIsDark(e.matches)
      }
    }

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  const toggleTheme = useCallback(() => setIsDark((prev) => !prev), [])

  return (
    <div className="min-h-screen flex flex-col">
      <Suspense fallback={<NavbarSkeleton />}>
        <Navbar isDark={isDark} toggleTheme={toggleTheme} />
      </Suspense>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
