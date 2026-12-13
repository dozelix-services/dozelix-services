"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Container } from "@/components/ui/Container"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { LogoMark } from "@/components/ui/LogoMark"
import { ThemeToggle } from "@/components/ui/ThemeToggle"
import { handleSameRouteClick } from "@/lib/scroll-top"

const links = [
  { href: "/portafolio", label: "Portafolio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/empresa", label: "Empresa" },
  { href: "/contacto", label: "Contacto" },
]

export function Navbar() {
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <Container className="flex h-14 items-center justify-between">
        <Link
          href="/"
          onClick={(e) => handleSameRouteClick(e, pathname, "/")}
          className="flex items-center gap-2.5 text-foreground font-bold text-lg tracking-tight"
        >
          <LogoMark className="size-8 shrink-0" />
          <span>
            dozelix <span className="text-secondary-strong">Services</span>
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
