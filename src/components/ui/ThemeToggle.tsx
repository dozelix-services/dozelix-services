"use client"

import { useEffect, useState } from "react"
import {
  THEME_STORAGE_KEY,
  applyTheme,
  getEffectiveTheme,
  getSystemTheme,
  readStoredTheme,
  removeStoredTheme,
  writeTheme,
  type ThemeMode,
} from "@/lib/theme"

const NEXT_MODE: Record<ThemeMode, ThemeMode> = {
  light: "dark",
  dark: "system",
  system: "light",
}

const MODE_LABEL: Record<ThemeMode, string> = {
  light: "claro",
  dark: "oscuro",
  system: "sistema",
}

export function ThemeToggle() {
  const [mode, setMode] = useState<ThemeMode>("system")
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const initialMode: ThemeMode = readStoredTheme() ?? "system"
    setMode(initialMode)
    applyTheme(getEffectiveTheme(initialMode), false)
    setMounted(true)

    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const handleSystemChange = (e: MediaQueryListEvent) => {
      if (readStoredTheme() !== null) return
      applyTheme(e.matches ? "dark" : "light", false)
    }
    // Sincroniza entre pestañas: otro tab pudo cambiar o borrar la preferencia
    const handleStorage = (e: StorageEvent) => {
      if (e.key !== THEME_STORAGE_KEY) return
      const nextMode: ThemeMode = readStoredTheme() ?? "system"
      setMode(nextMode)
      applyTheme(getEffectiveTheme(nextMode), false)
    }
    media.addEventListener("change", handleSystemChange)
    window.addEventListener("storage", handleStorage)
    return () => {
      media.removeEventListener("change", handleSystemChange)
      window.removeEventListener("storage", handleStorage)
    }
  }, [])

  const toggleTheme = () => {
    const next = NEXT_MODE[mode]
    setMode(next)
    if (next === "system") {
      removeStoredTheme()
      applyTheme(getSystemTheme())
    } else {
      writeTheme(next)
    }
  }

  // Antes del mount se muestra el ícono neutro (sistema); coincide con el SSR
  const shownMode: ThemeMode = mounted ? mode : "system"
  const label = mounted
    ? `Tema: ${MODE_LABEL[mode]}. Cambiar a ${MODE_LABEL[NEXT_MODE[mode]]}`
    : "Cambiar tema"

  const iconVisibility = (active: boolean) =>
    active ? "scale-100 opacity-100 rotate-0" : "scale-0 opacity-0 rotate-90"

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={label}
      aria-label={label}
      className="relative size-9 rounded-full border border-border/80 bg-card text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    >
      <span className="absolute inset-0 flex items-center justify-center">
        <span
          data-theme-icon="light"
          className={`theme-toggle-icon absolute transition-[transform,opacity] duration-300 ${iconVisibility(shownMode === "light")}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
          </svg>
        </span>

        <span
          data-theme-icon="dark"
          className={`theme-toggle-icon absolute transition-[transform,opacity] duration-300 ${iconVisibility(shownMode === "dark")}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
          </svg>
        </span>

        <span
          data-theme-icon="system"
          className={`theme-toggle-icon absolute transition-[transform,opacity] duration-300 ${iconVisibility(shownMode === "system")}`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 3v18a9 9 0 0 0 0-18Z" fill="currentColor" stroke="none" />
          </svg>
        </span>
      </span>
    </button>
  )
}
