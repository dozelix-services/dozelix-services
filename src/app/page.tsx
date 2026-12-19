import type { Metadata } from "next"
import { Hero } from "@/components/sections/Hero"
import { FAQ } from "@/components/sections/FAQ"
import { CTA } from "@/components/sections/CTA"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { ServiceCard } from "@/components/sections/ServiceCard"
import { services } from "@/data/services"
import { siteConfig } from "@/data/site"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export const metadata: Metadata = {
  title: "Desarrollo Web y Software para PyMEs en Chile",
  description:
    "Creo páginas web modernas, tiendas online y sistemas a medida rápidos y sin complicaciones para PyMEs en Concepción y todo Chile, directo conmigo. Cotiza sin compromiso.",
  openGraph: {
    title: `Desarrollo Web y Software para PyMEs | ${siteConfig.name}`,
    description:
      "Páginas web, e-commerce y sistemas a medida para PyMEs en Chile. Rápidos, modernos y sin suscripciones abusivas.",
    url: siteConfig.url,
    images: [
      {
        url: `${siteConfig.url}/opengraph-image`,
        width: 1200,
        height: 630,
        alt: "Dozelix services — Desarrollo web para PyMEs en Concepción, Chile",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Desarrollo Web y Software para PyMEs | ${siteConfig.name}`,
    description: "Páginas web, e-commerce y sistemas a medida para PyMEs en Concepción y todo Chile.",
    images: [`${siteConfig.url}/opengraph-image`],
  },
  alternates: {
    canonical: siteConfig.url,
  },
}

const faqJsonLd = {
  "@context": "https://schema.org",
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
        text: "Trabajo con transferencia bancaria (pesos chilenos - CLP), tarjetas de crédito/débito y pasarelas integradas (Mercado Pago / WebPay). El pago se estructura por hitos acordados en la propuesta: un anticipo al iniciar y el saldo contra entregas verificables, hasta la publicación y entrega final.",
      },
    },
    {
      "@type": "Question",
      name: "¿Tendré acceso para editar mi propia web o necesito programador?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Entrego las páginas con paneles autoadministrables sencillos si lo requieres, o bien realizo las actualizaciones por ti. Te capacito para que tengas autonomía total sobre tu contenido.",
      },
    },
    {
      "@type": "Question",
      name: "¿Incluyen hosting y dominio?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Te asesoro en la compra de tu dominio (.cl o .com) y configuro el hosting de alta velocidad en Vercel o servidores optimizados, garantizando máxima seguridad (SSL) y rendimiento.",
      },
    },
  ],
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Hero />

      <section className="border-t border-border bg-card py-20 md:py-28">
        <Container>
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-6">
            <div className="max-w-2xl">
              <SectionTitle>Servicios Principales</SectionTitle>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground mt-3">
                Catálogo de servicios web
              </h2>
              <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed">
                Seis servicios con plazo y pago publicados. Eliges uno, agendo contigo una llamada de 30 minutos y recibes propuesta con precio cerrado.
              </p>
            </div>
            <Link
              href="/servicios"
              className="mt-2 md:mt-0 inline-flex items-center gap-2 rounded-lg border border-border bg-background px-5 py-3 text-sm font-semibold text-primary-strong transition-[background-color,color,border-color] duration-150 hover:border-primary-strong group shrink-0"
            >
              Ver catálogo completo{" "}
              <ArrowRight className="size-4" />
            </Link>
          </div>

          <div className="border-b border-border">
            {services.map((s, idx) => (
              <ServiceCard
                key={s.title}
                title={s.title}
                description={s.description}
                example={s.example}
                index={idx + 1}
              />
            ))}
          </div>
        </Container>
      </section>

      <FAQ />
      <CTA />
    </>
  )
}
