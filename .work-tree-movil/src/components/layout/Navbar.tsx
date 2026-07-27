"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Container } from "@/components/ui/Container"
import { ThemeToggle } from "@/components/ui/ThemeToggle"

interface NavbarProps {
  isDark: boolean
  toggleTheme: () => void
}

const links = [
  { href: "/portafolio", label: "Portafolio" },
  { href: "/servicios", label: "Servicios" },
  { href: "/sobre-mi", label: "Sobre mí" },
  { href: "/contacto", label: "Contacto" },
]

export function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const pathname = usePathname()

  const isActive = (href: string) => pathname === href

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <Container className="flex h-14 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-foreground font-bold text-sm tracking-tight"
        >
          <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-extrabold text-sm">
            D
          </div>
          <span className="hidden sm:inline">
            Diavel <span className="text-primary">Services</span>
          </span>
        </Link>

        <div className="flex items-center gap-4">
          <nav className="hidden md:flex items-center gap-1" aria-label="Navegación principal">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive(link.href) ? "page" : undefined}
                className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors ${
                  isActive(link.href)
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
        </div>
      </Container>
    </header>
  )
}

