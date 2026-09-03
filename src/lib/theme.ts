export type Theme = "light" | "dark"

export const THEME_STORAGE_KEY = "dozelix:theme"

export function getSystemTheme(): Theme {
  if (typeof window === "undefined") return "light"
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
}

export function readStoredTheme(): Theme | null {
  try {
    const v = localStorage.getItem(THEME_STORAGE_KEY)
    if (v === "light" || v === "dark") return v
    return null
  } catch {
    return null
  }
}

export function applyTheme(theme: Theme, animate = true): void {
  const root = document.documentElement
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  // Sin animación en carga inicial o si el usuario prefiere movimiento reducido
  if (!animate || reduceMotion) {
    root.classList.toggle("dark", theme === "dark")
    root.style.colorScheme = theme
    return
  }
  root.classList.add("theme-anim")
  root.classList.toggle("dark", theme === "dark")
  root.style.colorScheme = theme
  window.setTimeout(() => root.classList.remove("theme-anim"), 500)
}

export function writeTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {}
  applyTheme(theme)
}
