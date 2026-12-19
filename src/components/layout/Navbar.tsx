"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Container } from "@/components/ui/Container"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/ui/ThemeToggle"
import { handleSameRouteClick } from "@/lib/scroll-top"

const links = [
  { href: "/portafolio", label: "Portafolio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/contacto", label: "Contacto" },
]

export function Navbar() {
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <Container className="flex h-14 items-center justify-between">
        {/* Logo + wordmark visible al lado (pedido de Samuel, 2026-12-15):
            imagen entregada (public/brand/logo.png, recortada desde el PNG
            original); el SVG BrandMark no se manipula ni se usa acá. El
            aria-label se mantiene como nombre accesible exacto del enlace. */}
        <Link
          href="/"
          onClick={(e) => handleSameRouteClick(e, pathname, "/")}
          aria-label="Dozelix services"
          className="flex items-center gap-2.5"
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- logo raster entregado por el cliente, asset estatico local */}
          <img src="/brand/logo.png" alt="" className="h-7 w-auto" />
          <span className="font-display text-base font-bold tracking-tight text-foreground">
            Dozelix <span className="text-secondary-strong">services</span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <nav className="hidden md:flex items-center gap-1" aria-label="Navegación principal">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={(e) => handleSameRouteClick(e, pathname, link.href)}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`px-3.5 py-2 text-sm font-medium rounded-md transition-[background-color,color] duration-150 ${
                  isActive(link.href)
                    ? "bg-card border border-border text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          {/* Acceso al servicio siempre visible, sin scroll (regla de 3 segundos) */}
          <Link
            href="/contacto"
            onClick={(e) => handleSameRouteClick(e, pathname, "/contacto")}
            className={cn(buttonVariants({ size: "sm", className: "hidden sm:inline-flex" }))}
          >
            Agendar asesoría
          </Link>
          {/* Tema claro/oscuro: botón único sol/luna, al extremo derecho
              de la barra (visible en todos los anchos, sin duplicar) */}
          <ThemeToggle />
        </div>
      </Container>
    </header>
  )
}
