"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Zap, Code2, Building2, MessageSquare } from "lucide-react"
import { handleSameRouteClick } from "@/lib/scroll-top"

const navItems = [
  { label: "Portafolio", href: "/portafolio", icon: Code2 },
  { label: "Servicios", href: "/servicios", icon: Zap },
  { label: "Inicio", href: "/", icon: Home },
  { label: "Empresa", href: "/empresa", icon: Building2 },
  { label: "Contacto", href: "/contacto", icon: MessageSquare },
]

export function MobileBottomNav() {
  const pathname = usePathname()

  const isItemActive = (href: string) => {
    return pathname === href
  }

  return (
    <nav
      id="mobile-nav"
      aria-label="Navegación móvil inferior"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background border-t border-border px-2 pt-1.5 pb-[calc(0.375rem+env(safe-area-inset-bottom))] flex items-center justify-around"
    >
      {navItems.map((item) => {
        const Icon = item.icon
        const active = isItemActive(item.href)
        return (
          <Link
            key={item.label}
            href={item.href}
            onClick={(e) => handleSameRouteClick(e, pathname, item.href)}
            aria-current={active ? "page" : undefined}
            className={`flex flex-col items-center justify-center py-1 px-2 min-w-[56px] min-h-[48px] rounded-md transition-[color,background-color] duration-150 ${
              active
                ? "text-secondary-strong font-bold"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <div
              className={`p-1 rounded-md ${
                active ? "bg-secondary/15 text-secondary-strong" : "bg-transparent"
              }`}
            >
              <Icon className="size-5" />
            </div>
            <span className="text-[11px] tracking-tight mt-0.5 font-medium">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
