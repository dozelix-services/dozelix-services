import type { Metadata } from "next"
import { siteConfig } from "@/data/site"

export const metadata: Metadata = {
  title: "Contacto | Cotiza tu Página Web o Sistema",
  description:
    "Comunícate directamente con dozelix Services en Chile por WhatsApp, correo o agenda una videollamada. Cotiza tu página web, e-commerce o sistema sin compromiso.",
  openGraph: {
    title: `Contacto | ${siteConfig.name}`,
    description:
      "Ponte en contacto directo por WhatsApp o correo con dozelix Services para tu próximo proyecto web.",
    url: `${siteConfig.url}/contacto`,
  },
  alternates: {
    canonical: `${siteConfig.url}/contacto`,
  },
}

export default function ContactoLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
