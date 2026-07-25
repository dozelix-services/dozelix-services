"use client"

import { useState, useEffect, useRef, useCallback } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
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
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const prevFocusRef = useRef<HTMLElement | null>(null)

  const close = useCallback(() => setOpen(false), [])
  const toggle = useCallback(() => setOpen((prev) => !prev), [])

  useEffect(() => {
    if (open) {
      prevFocusRef.current = document.activeElement as HTMLElement
    }
  }, [open])

  useEffect(() => {
    close()
  }, [pathname, close])

  useEffect(() => {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    if (open) {
      document.body.style.overflow = "hidden"
      document.body.style.paddingRight = `${scrollbarWidth}px`
    } else {
      document.body.style.overflow = ""
      document.body.style.paddingRight = ""
    }
    return () => {
      document.body.style.overflow = ""
      document.body.style.paddingRight = ""
    }
  }, [open])

  useEffect(() => {
    if (!open) {
      prevFocusRef.current?.focus()
      return
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close()
        triggerRef.current?.focus()
        return
      }
      if (e.key === "Tab" && menuRef.current) {
        const focusable = menuRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
        if (focusable.length === 0) return
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        if (e.shiftKey) {
          if (document.activeElement === first) {
            e.preventDefault()
            last.focus()
          }
        } else {
          if (document.activeElement === last) {
            e.preventDefault()
            first.focus()
          }
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [open, close])

  const isActive = (href: string) => pathname === href

  return (
    <>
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

          <div className="flex items-center gap-2">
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

            <div className="flex items-center gap-1">
              <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
              <button
                ref={triggerRef}
                type="button"
                className="md:hidden flex size-11 items-center justify-center rounded-lg text-foreground hover:bg-muted transition-colors"
                onClick={toggle}
                aria-label={open ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </div>
        </Container>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className={`md:hidden fixed inset-0 z-40 bg-background transition-opacity duration-200 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex h-14 items-center justify-between border-b border-border px-4">
          <Link
            href="/"
            onClick={close}
            className="flex items-center gap-2.5 text-foreground font-bold text-sm tracking-tight"
          >
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-extrabold text-sm">
              D
            </div>
            <span>Diavel <span className="text-primary">Services</span></span>
          </Link>
          <ThemeToggle isDark={isDark} toggleTheme={toggleTheme} />
        </div>

        <nav className="flex flex-col gap-1 px-4 pt-6" aria-label="Navegación móvil">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`px-4 py-3.5 text-base font-medium rounded-lg transition-colors ${
                isActive(link.href)
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              }`}
              onClick={close}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </>
  )
}
