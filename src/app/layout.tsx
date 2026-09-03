import type { Metadata, Viewport } from "next"
import { JetBrains_Mono } from "next/font/google"
import "@/css/main.css"
import { ClientLayout } from "./ClientLayout"
import { SkipLink } from "@/components/ui/SkipLink"
import { Footer } from "@/components/layout/Footer"
import { siteConfig } from "@/data/site"

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
  adjustFontFallback: true,
  fallback: ["system-ui", "monospace"],
})

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f6f1ea" },
    { media: "(prefers-color-scheme: dark)", color: "#12100e" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
}

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: "Samuel Mendoza (dozelix)", url: "https://github.com/dozelix" }],
  creator: "Samuel Mendoza",
  publisher: siteConfig.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteConfig.url,
    languages: {
      "es-CL": siteConfig.url,
      "x-default": siteConfig.url,
    },
  },
  openGraph: {
    type: "website",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: "es_CL",
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "dozelix Services — Desarrollo web para PyMEs en Chile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: "@dozelix",
    images: [`${siteConfig.url}/opengraph-image`],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "32x32" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      name: siteConfig.name,
      url: siteConfig.url,
      description: siteConfig.description,
      inLanguage: "es-CL",
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
    {
      "@type": "ProfessionalService",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/android-chrome-512x512.png`,
      description: siteConfig.description,
      email: siteConfig.contactEmail,
      address: {
        "@type": "PostalAddress",
        addressCountry: "CL",
        addressLocality: "Concepción",
        addressRegion: "Biobío",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: -36.8201,
        longitude: -73.0443,
      },
      areaServed: [
        {
          "@type": "City",
          name: "Concepción",
        },
        {
          "@type": "Country",
          name: "Chile",
        },
      ],
      priceRange: "$$",
      sameAs: [
        `https://github.com/${siteConfig.socials.github}`,
      ],
      founder: {
        "@type": "Person",
        name: "Samuel Mendoza",
        url: `https://github.com/${siteConfig.socials.github}`,
        jobTitle: siteConfig.role,
      },
    },
  ],
}

const themeScript = `
  (function() {
    try {
      var stored = localStorage.getItem('dozelix:theme')
      var theme = stored === 'light' || stored === 'dark' ? stored : (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
      document.documentElement.classList.toggle('dark', theme === 'dark')
      document.documentElement.style.colorScheme = theme
    } catch (e) {
      try {
        var fallback = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
        document.documentElement.classList.toggle('dark', fallback === 'dark')
        document.documentElement.style.colorScheme = fallback
      } catch (_) {
        document.documentElement.classList.add('light')
        document.documentElement.style.colorScheme = 'light'
      }
    }
  })()
`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" dir="ltr" suppressHydrationWarning>
      <head>
        <script key="theme-script" dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          key="jsonld-script"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={`${jetbrainsMono.variable} font-sans antialiased`}>
        <SkipLink />
        {/* Compensa barras fijas móviles (CTA + nav + safe-area iPhone) */}
        <div className="min-h-screen flex flex-col pb-[calc(10rem+env(safe-area-inset-bottom))] md:pb-0">
          <ClientLayout>{children}</ClientLayout>
          <Footer />
        </div>
      </body>
    </html>
  )
}
