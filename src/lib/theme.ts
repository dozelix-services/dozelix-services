export type Theme = "light" | "dark"
export type ThemeMode = Theme | "system"

export const THEME_STORAGE_KEY = "dozelix:theme"

/** Color del chrome del navegador por tema — debe coincidir con los fondos reales de main.css */
export const THEME_COLORS: Record<Theme, string> = {
  light: "#f3f1ed",
  dark: "#161512",
}

let animTimer: ReturnType<typeof setTimeout> | undefined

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

export function removeStoredTheme(): void {
  try {
    localStorage.removeItem(THEME_STORAGE_KEY)
  } catch {}
}

export function getEffectiveTheme(mode: ThemeMode): Theme {
  return mode === "system" ? getSystemTheme() : mode
}

/** Actualiza el meta theme-color al tema efectivo (la meta SSR responde solo al sistema) */
function updateThemeColorMeta(theme: Theme): void {
  if (typeof document === "undefined") return
  const metas = document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
  const meta = metas[0]
  if (!meta) return
  meta.removeAttribute("media")
  meta.content = THEME_COLORS[theme]
}

export function applyTheme(theme: Theme, animate = true): void {
  const root = document.documentElement
  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  // Cancela la limpieza previa: toggles rápidos no deben cortar la animación vigente
  if (animTimer !== undefined) {
    clearTimeout(animTimer)
    animTimer = undefined
  }
  root.classList.toggle("dark", theme === "dark")
  root.style.colorScheme = theme
  updateThemeColorMeta(theme)
  // Sin animación en carga inicial o si el usuario prefiere movimiento reducido
  if (!animate || reduceMotion) {
    root.classList.remove("theme-anim")
    return
  }
  root.classList.add("theme-anim")
  animTimer = setTimeout(() => {
    root.classList.remove("theme-anim")
    animTimer = undefined
  }, 500)
}

export function writeTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {}
  applyTheme(theme)
}
