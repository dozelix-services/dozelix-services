"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Container } from "@/components/ui/Container"
import { ThemeToggle } from "@/components/ui/ThemeToggle"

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
    <header className="sticky top-0 z-50 border-b border-border bg-background/60 backdrop-blur-xl supports-[backdrop-filter]:bg-background/40 shadow-[0_4px_24px_rgba(0,0,0,0.04)] dark:bg-background/30 dark:border-white/10">
      <Container className="flex h-14 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-foreground font-bold text-sm tracking-tight"
        >
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-extrabold text-sm">
            D
          </div>
          <span className="hidden sm:inline">
            dozelix <span className="text-primary">Services</span>
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <nav className="hidden md:flex items-center gap-1" aria-label="Navegación principal">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`px-3.5 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                  isActive(link.href)
                    ? "bg-card/60 backdrop-blur-md border border-border text-foreground shadow-sm dark:bg-card/40 dark:border-white/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-card/30 hover:backdrop-blur-md"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <ThemeToggle />
        </div>
      </Container>
    </header>
  )
}
