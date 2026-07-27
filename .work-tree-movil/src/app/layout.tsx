import type { Metadata, Viewport } from "next"
import { JetBrains_Mono } from "next/font/google"
import "@/css/main.css"
import { ClientLayout } from "./ClientLayout"
import { SkipLink } from "@/components/ui/SkipLink"
import { siteConfig } from "@/data/site"

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin", "latin-ext"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  preload: false,
})

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#faf7f3" },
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
    canonical: "./",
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
        url: `${siteConfig.url}/favicon.svg`,
        width: 800,
        height: 600,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    creator: "@dozelix",
    images: [`${siteConfig.url}/favicon.svg`],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
    apple: "/favicon.svg",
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
      logo: `${siteConfig.url}/favicon.svg`,
      description: siteConfig.description,
      email: siteConfig.contactEmail,
      address: {
        "@type": "PostalAddress",
        addressCountry: "CL",
        addressLocality: "Chile",
      },
      geo: {
        "@type": "GeoCoordinates",
        addressCountry: "CL",
      },
      areaServed: {
        "@type": "Country",
        name: "Chile",
      },
      priceRange: "$$",
      sameAs: [
        `https://github.com/${siteConfig.socials.github}`,
        `https://instagram.com/${siteConfig.socials.instagram}`,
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
      var theme = localStorage.getItem('theme')
      if (!theme) {
        theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      }
      document.documentElement.classList.toggle('dark', theme === 'dark')
      document.documentElement.style.colorScheme = theme
    } catch (e) {
      document.documentElement.classList.add('dark')
      document.documentElement.style.colorScheme = 'dark'
    }
  })()
`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        <script key="theme-script" dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          key="jsonld-script"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <link key="preconnect-cal" rel="preconnect" href="https://app.cal.com" />
      </head>
      <body className={`${jetbrainsMono.variable} font-sans antialiased`}>
        <SkipLink />
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  )
}
