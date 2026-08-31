"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Zap, Code2, User, MessageSquare } from "lucide-react"

const navItems = [
  { label: "Portafolio", href: "/portafolio", icon: Code2 },
  { label: "Servicios", href: "/servicios", icon: Zap },
  { label: "Inicio", href: "/", icon: Home },
  { label: "Sobre mí", href: "/sobre-mi", icon: User },
  { label: "Contacto", href: "/contacto", icon: MessageSquare },
]

export function MobileBottomNav() {
  const pathname = usePathname()

  const isItemActive = (href: string) => {
    return pathname === href
  }

  return (
    <nav
      aria-label="Navegación móvil inferior"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-background/60 backdrop-blur-xl border-t border-border/40 px-2 py-1.5 flex items-center justify-around shadow-[0_-8px_32px_rgba(0,0,0,0.08)] dark:bg-background/30 dark:border-white/10"
    >
      {navItems.map((item) => {
        const Icon = item.icon
        const active = isItemActive(item.href)
        return (
          <Link
            key={item.label}
            href={item.href}
            className={`flex flex-col items-center justify-center py-1 px-2 min-w-[56px] rounded-xl transition-all duration-200 ${
              active
                ? "text-primary scale-105 font-bold"
                : "text-muted-foreground hover:text-foreground active:scale-95"
            }`}
          >
            <div
              className={`p-1 rounded-xl transition-colors backdrop-blur-sm ${
                active ? "bg-primary/15 border border-primary/20 text-primary shadow-sm" : "bg-transparent"
              }`}
            >
              <Icon className="size-5" />
            </div>
            <span className="text-[10px] tracking-tight mt-0.5 font-medium">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
