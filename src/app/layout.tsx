import type { Metadata, Viewport } from "next"
import "@/css/main.css"
import { Analytics } from "@vercel/analytics/next"
import { ClientLayout } from "./ClientLayout"
import { SkipLink } from "@/components/ui/SkipLink"
import { Footer } from "@/components/layout/Footer"
import { siteConfig } from "@/data/site"
import { fontVariables } from "@/lib/fonts"
import { SpeedInsights } from "@vercel/speed-insights/next"

export const viewport: Viewport = {
  // Un color por esquema: el claro es el background de siempre; el oscuro
  // es hsl(222 28% 9%) de la paleta .dark en main.css.
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f3f8" },
    { media: "(prefers-color-scheme: dark)", color: "#11141d" },
  ],
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
}

/**
 * Tema inicial antes del primer paint (sin FOUC): lee la elección guardada
 * (`dozelix:theme`, ver src/lib/theme.ts) o, si no hay, el esquema del
 * sistema, y marca `.dark` en <html>. Va inline a propósito; la CSP ya
 * permite 'unsafe-inline' en script-src (next.config.ts).
 */
const themeScript = `(function(){try{var t=localStorage.getItem("dozelix:theme");if(t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches)){document.documentElement.classList.add("dark")}}catch(e){}})()`

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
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
        alt: "Dozelix services — Desarrollo web para PyMEs en Chile",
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
  // URLs de íconos versionadas (?v=2, 2026-12-15): la caché de favicon del
  // navegador no se invalida sola tras un cambio de marca; sin esto, las
  // pestañas seguían mostrando el ícono anterior al rediseño.
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "32x32" },
      { url: "/favicon.svg?v=2", type: "image/svg+xml" },
      { url: "/favicon-32x32.png?v=2", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png?v=2", sizes: "16x16", type: "image/png" },
    ],
    shortcut: "/favicon.ico?v=2",
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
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
      founder: {
        "@type": "Person",
        name: siteConfig.personName,
      },
      url: siteConfig.url,
      logo: `${siteConfig.url}/android-chrome-512x512.png?v=2`,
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
    },
  ],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-CL" dir="ltr" suppressHydrationWarning className={fontVariables}>
      <head>
        <script key="theme-script" dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          key="jsonld-script"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <SkipLink />
        {/* Compensa barras fijas móviles (CTA + nav + safe-area iPhone) */}
        <div className="min-h-screen flex flex-col pb-[calc(10rem+env(safe-area-inset-bottom))] md:pb-0">
          <ClientLayout>{children}</ClientLayout>
          <Footer />
        </div>
        <SpeedInsights />
      </body>
    </html>
  )
}
