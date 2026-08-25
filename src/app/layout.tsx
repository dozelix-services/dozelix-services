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
    canonical: siteConfig.url,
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
      logo: siteConfig.ogImage,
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
        addressCountry: "CL",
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
    {
      "@type": "FAQPage",
      "@id": `${siteConfig.url}/#faq`,
      inLanguage: "es-CL",
      mainEntity: [
        {
          "@type": "Question",
          name: "¿Cuánto tiempo toma desarrollar una página web o sistema?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Una landing page o sitio corporativo suele estar listo entre 5 y 10 días hábiles. Proyectos más complejos o e-commerce varían entre 2 y 4 semanas, dependiendo de los requerimientos y entrega de contenidos.",
          },
        },
        {
          "@type": "Question",
          name: "¿Cuáles son las formas de pago disponibles?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Trabajamos con transferencia bancaria (pesos chilenos - CLP), tarjetas de crédito/débito y pasarelas integradas (Mercado Pago / WebPay). Por lo general se solicita un 50% al iniciar y 50% al finalizar el proyecto.",
          },
        },
        {
          "@type": "Question",
          name: "¿Tendré acceso para editar mi propia web o necesito programador?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Entregamos las páginas con paneles autoadministrables sencillos si lo requieres, o bien realizamos actualizaciones directas. Te capacitamos para que tengas autonomía total sobre tu contenido.",
          },
        },
        {
          "@type": "Question",
          name: "¿Incluyen hosting y dominio?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Te asesoramos en la compra de tu dominio (.cl o .com) y configuramos el hosting de alta velocidad en Vercel o servidores optimizados, garantizando máxima seguridad (SSL) y rendimiento.",
          },
        },
      ],
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${siteConfig.url}/#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Inicio",
          item: siteConfig.url,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Servicios",
          item: `${siteConfig.url}/servicios`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Portafolio",
          item: `${siteConfig.url}/portafolio`,
        },
        {
          "@type": "ListItem",
          position: 4,
          name: "Contacto",
          item: `${siteConfig.url}/contacto`,
        },
      ],
    },
  ],
}

const themeScript = `
  (function() {
    try {
      var theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
      document.documentElement.classList.toggle('dark', theme === 'dark')
      document.documentElement.style.colorScheme = theme
    } catch (e) {
      document.documentElement.classList.add('light')
      document.documentElement.style.colorScheme = 'light'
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
