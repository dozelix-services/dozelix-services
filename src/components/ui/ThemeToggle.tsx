"use client"

import { useEffect, useState } from "react"
import { Moon, Sun } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { THEME_STORAGE_KEY } from "@/lib/theme"

/**
 * Botón único sol/luna del tema (2026-12-13): vive solo en la Navbar,
 * visible en todos los anchos — no se duplica en la navegación móvil.
 * Los iconos se muestran/ocultan por CSS según `.dark` en <html>, así el
 * correcto se ve desde el primer paint (el script inline de layout.tsx
 * ya aplicó la clase); el estado de React solo alimenta el aria-label.
 */
export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const sync = () => setIsDark(document.documentElement.classList.contains("dark"))
    sync()
    // Sincroniza entre pestañas: otro tab cambió el tema guardado.
    const onStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY) sync()
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [])

  const toggleTheme = () => {
    // classList.toggle devuelve true si la clase quedó presente (tema dark).
    const next = document.documentElement.classList.toggle("dark")
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, next ? "dark" : "light")
    } catch {}
    setIsDark(next)
  }

  const label = isDark ? "Cambiar a modo claro" : "Cambiar a modo oscuro"

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      aria-pressed={isDark}
      title={label}
      className={cn(buttonVariants({ variant: "outline", size: "icon-sm" }))}
    >
      <Moon className="size-4 dark:hidden" aria-hidden="true" />
      <Sun className="hidden size-4 dark:block" aria-hidden="true" />
    </button>
  )
}
