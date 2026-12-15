import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google"

/**
 * Tipografía del estilo «terminal geométrico marino» (2026-12-15, ticket
 * 0003): Space Grotesk titulares, Inter párrafos, JetBrains Mono acento y
 * datos. `next/font/google` las descarga en build y las sirve self-hosted
 * desde el propio dominio (sin requests a Google en runtime; la CSP ya
 * permite `font-src 'self' data:`). Se exponen como variables CSS y los
 * tokens `--font-*` de `src/css/main.css` las consumen con fallback del
 * sistema. `latin-ext` cubre «—», «» y diacríticos del español fuera de
 * Latin-1.
 */
const inter = Inter({
  subsets: ["latin", "latin-ext"],
  variable: "--font-inter",
  display: "swap",
})

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-space-grotesk",
  display: "swap",
})

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

export const fontVariables = `${inter.variable} ${spaceGrotesk.variable} ${jetBrainsMono.variable}`
