"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Container } from "@/components/ui/Container"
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
    <header className="sticky top-0 z-50 border-b border-border/40 bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/40 shadow-[0_4px_24px_rgba(0,0,0,0.04)]">
      <Container className="flex h-14 items-center justify-between">
        <Link
          href="/"
          onClick={(e) => handleSameRouteClick(e, pathname, "/")}
          className="flex items-center gap-2.5 text-foreground font-bold text-sm tracking-tight"
        >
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
                className={`px-3.5 py-2 text-sm font-medium rounded-full transition-[background-color,color,border-color] duration-200 ${
                  isActive(link.href)
                    ? "bg-card border border-border/50 text-foreground shadow-sm"
                    : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </header>
  )
}
