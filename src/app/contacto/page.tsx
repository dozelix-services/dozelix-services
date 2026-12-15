import type { Metadata } from "next"
import { ContactoClient } from "./ContactoClient"
import { siteConfig } from "@/data/site"

export const metadata: Metadata = {
  title: "Contacto | Cotiza tu Página Web o Sistema",
  description:
    "Comunícate directamente con Dozelix services en Chile por WhatsApp, correo o agenda una videollamada. Cotiza tu página web, e-commerce o sistema sin compromiso.",
  openGraph: {
    title: `Contacto | ${siteConfig.name}`,
    description:
      "Ponte en contacto directo por WhatsApp o correo con Dozelix services para tu próximo proyecto web.",
    url: `${siteConfig.url}/contacto`,
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Contacto — Dozelix services en Concepción, Chile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contacto | ${siteConfig.name}`,
    description: "Agenda una reunión o escribe a Dozelix services — respuesta en <24h hábiles.",
    images: [`${siteConfig.url}/opengraph-image`],
  },
  alternates: {
    canonical: `${siteConfig.url}/contacto`,
  },
}

export default function Contacto() {
  return <ContactoClient />
}
