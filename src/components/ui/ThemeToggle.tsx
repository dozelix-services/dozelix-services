"use client"

import { useEffect, useState } from "react"
import { applyTheme, getSystemTheme, readStoredTheme, writeTheme, type Theme } from "@/lib/theme"

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    const stored = readStoredTheme()
    const initial = stored ?? getSystemTheme()
    setTheme(initial)
    applyTheme(initial, false)
    setMounted(true)

    const media = window.matchMedia("(prefers-color-scheme: dark)")
    const handleSystemChange = (e: MediaQueryListEvent) => {
      if (readStoredTheme() !== null) return
      const next: Theme = e.matches ? "dark" : "light"
      setTheme(next)
      applyTheme(next)
    }
    media.addEventListener("change", handleSystemChange)
    return () => media.removeEventListener("change", handleSystemChange)
  }, [])

  const isDark = theme === "dark"
  const toggleTheme = () => {
    const next: Theme = isDark ? "light" : "dark"
    setTheme(next)
    writeTheme(next)
  }

  const showSun = mounted ? isDark : false
  const showMoon = mounted ? !isDark : true

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative size-9 rounded-full border border-border/80 bg-card text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={
        mounted ? (isDark ? "Activar modo claro" : "Activar modo oscuro") : "Cambiar tema"
      }
    >
      <span className="absolute inset-0 flex items-center justify-center">
        <span
          className={`absolute transition-[transform,opacity] duration-300 ${
            showSun ? "scale-100 opacity-100 rotate-0" : "scale-0 opacity-0 rotate-90"
          }`}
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
          className={`absolute transition-[transform,opacity] duration-300 ${
            showMoon ? "scale-100 opacity-100 rotate-0" : "scale-0 opacity-0 -rotate-90"
          }`}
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
      </span>
    </button>
  )
}
