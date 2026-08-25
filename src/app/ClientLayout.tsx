"use client"

import { Suspense, useEffect } from "react"
import { Footer } from "@/components/layout/Footer"
import { Navbar } from "@/components/layout/Navbar"
import { MobileBottomNav } from "@/components/layout/MobileBottomNav"
import { StickyMobileCTA } from "@/components/layout/StickyMobileCTA"
import { CookieBanner } from "@/components/ui/CookieBanner"
import { Analytics } from "@/components/analytics/Analytics"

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
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")

    const handleChange = (e: MediaQueryListEvent) => {
      const root = document.documentElement
      root.classList.toggle("dark", e.matches)
      root.style.colorScheme = e.matches ? "dark" : "light"
    }

    mediaQuery.addEventListener("change", handleChange)
    return () => mediaQuery.removeEventListener("change", handleChange)
  }, [])

  return (
    <div className="min-h-screen flex flex-col pb-28 md:pb-0">
      <Analytics />
      <Suspense fallback={<NavbarSkeleton />}>
        <Navbar />
      </Suspense>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <Footer />
      <StickyMobileCTA />
      <MobileBottomNav />
      <CookieBanner />
    </div>
  )
}
