import type { Metadata } from "next"
import { JetBrains_Mono } from "next/font/google"
import "@/css/main.css"
import { ClientLayout } from "./ClientLayout"
import { SkipLink } from "@/components/ui/SkipLink"

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains-mono",
  display: "swap",
})

const siteUrl = "https://diavel-services.vercel.app"
const siteName = "Diavel Services"
const description =
  "Diavel Services — Páginas web, tiendas online y sistemas digitales modernos para PyMEs en Chile. Diseño excepcional y sin cuotas abusivas."

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${siteName} | Páginas Web y Sistemas para PyMEs en Chile`,
    template: `%s | ${siteName}`,
  },
  description,
  keywords: [
    "Diavel", "desarrollo web", "PyMEs", "Chile", "páginas web",
    "React", "TypeScript", "tiendas online", "dozelix",
  ],
  authors: [{ name: "Samuel Mendoza (dozelix)", url: "https://github.com/dozelix" }],
  creator: "Samuel Mendoza",
  robots: { index: true, follow: true },
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName,
    title: `${siteName} | Páginas Web y Sistemas para PyMEs en Chile`,
    description,
    locale: "es_CL",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Diavel Services — Desarrollo web para PyMEs en Chile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteName} | Páginas Web y Sistemas para PyMEs en Chile`,
    description,
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.svg",
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteName,
  url: siteUrl,
  description,
  author: {
    "@type": "Person",
    name: "Samuel Mendoza",
    url: "https://github.com/dozelix",
  },
  inLanguage: "es-CL",
}

const themeScript = `
  (function() {
    var theme = localStorage.getItem('theme')
    if (!theme) {
      theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.style.colorScheme = theme
  })()
`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <meta name="color-scheme" content="light dark" />
        <meta name="theme-color" content="#faf7f3" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#12100e" media="(prefers-color-scheme: dark)" />
      </head>
      <body className={`${jetbrainsMono.variable} font-sans antialiased`}>
        <SkipLink />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
