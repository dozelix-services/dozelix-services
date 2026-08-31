import type { Metadata } from "next"
import { Hero } from "@/components/sections/Hero"
import { FAQ } from "@/components/sections/FAQ"
import { CTA } from "@/components/sections/CTA"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { ServiceCard } from "@/components/sections/ServiceCard"
import { Reveal } from "@/components/ui/Reveal"
import { services } from "@/data/services"
import { siteConfig } from "@/data/site"
import Link from "next/link"
import { ArrowRight, Globe, ShoppingCart, Code2, Zap, CalendarCheck } from "lucide-react"

export const metadata: Metadata = {
  title: "Desarrollo Web y Software para PyMEs en Chile",
  description:
    "Creamos páginas web modernas, tiendas online y sistemas a medida rápidos y sin complicaciones para PyMEs en Concepción y todo Chile. Cotiza sin compromiso.",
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
        alt: "dozelix Services — Desarrollo web para PyMEs en Concepción, Chile",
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

const icons = [Globe, ShoppingCart, Code2, Zap, CalendarCheck]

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
}

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Hero />

      <section className="relative bg-card/20 backdrop-blur-md py-20 md:py-28 dark:bg-card/10">
        <div aria-hidden="true" className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border/30 to-transparent" />
        <Container>
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
              <div className="max-w-2xl">
                <SectionTitle>Servicios Principales</SectionTitle>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-foreground mt-3">
                  Soluciones digitales diseñadas para acelerar el crecimiento de tu negocio
                </h2>
                <p className="text-base sm:text-lg text-muted-foreground mt-4 leading-relaxed font-normal">
                  Desarrollo web y software pragmático, ultrarrápido y sin complicaciones tecnológicas.
                </p>
              </div>
              <Link
                href="/servicios"
                className="mt-2 md:mt-0 inline-flex items-center gap-2 rounded-xl bg-card/40 backdrop-blur-md border border-border/50 px-5 py-3 text-sm font-semibold text-primary transition-all duration-200 hover:bg-primary hover:text-primary-foreground hover:border-primary group shrink-0 dark:bg-card/20 dark:border-white/10"
              >
                Ver todos los servicios{" "}
                <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((s, idx) => {
              const Icon = icons[idx % icons.length]
              return (
                <Reveal key={s.title} delay={idx * 80}>
                  <ServiceCard
                    title={s.title}
                    description={s.description}
                    example={s.example}
                    icon={Icon}
                  />
                </Reveal>
              )
            })}
          </div>
        </Container>
      </section>

      <FAQ />
      <CTA />
    </>
  )
}
