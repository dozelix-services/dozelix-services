"use client"

import { Suspense } from "react"
import { Navbar } from "@/components/layout/Navbar"
import { MobileBottomNav } from "@/components/layout/MobileBottomNav"
import { StickyMobileCTA } from "@/components/layout/StickyMobileCTA"
import { CookieBanner } from "@/components/ui/CookieBanner"
import { Analytics } from "@/components/analytics/Analytics"
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics"
import { Clarity } from "@/components/analytics/Clarity"
import { MetaPixel } from "@/components/analytics/MetaPixel"

function NavbarSkeleton() {
  return (
    <header role="status" aria-label="Cargando navegación" className="sticky top-0 z-50 w-full border-b border-border bg-background">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="h-6 w-32 rounded-md bg-muted animate-pulse" />
        <div className="flex items-center gap-3">
          <div className="hidden md:flex gap-1">
            <div className="h-9 w-16 rounded-md bg-muted animate-pulse" />
            <div className="h-9 w-16 rounded-md bg-muted animate-pulse" />
            <div className="h-9 w-16 rounded-md bg-muted animate-pulse" />
          </div>
          <div className="size-9 rounded-md bg-muted animate-pulse" />
          <div className="size-9 rounded-md bg-muted animate-pulse" />
        </div>
      </div>
    </header>
  )
}

export function ClientLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Analytics />
      <GoogleAnalytics />
      <Clarity />
      <MetaPixel />
      <Suspense fallback={<NavbarSkeleton />}>
        <Navbar />
      </Suspense>
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <StickyMobileCTA />
      <MobileBottomNav />
      <CookieBanner />
    </>
  )
}
