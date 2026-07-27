import { Hero } from "@/components/sections/Hero"
import { FAQ } from "@/components/sections/FAQ"
import { CTA } from "@/components/sections/CTA"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { ServiceCard } from "@/components/sections/ServiceCard"
import { services } from "@/data/services"
import Link from "next/link"
import { ArrowRight, Globe, ShoppingCart, Code2, Zap, CalendarCheck } from "lucide-react"

const icons = [Globe, ShoppingCart, Code2, Zap, CalendarCheck]

export default function Home() {
  return (
    <>
      <Hero />

      <section className="border-t border-border/60 bg-card/30 py-20 md:py-28">
        <Container>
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
              className="mt-2 md:mt-0 inline-flex items-center gap-2 rounded-xl bg-primary/10 px-5 py-3 text-sm font-semibold text-primary transition-all duration-200 hover:bg-primary hover:text-primary-foreground group shrink-0"
            >
              Ver todos los servicios{" "}
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {services.map((s, idx) => {
              const Icon = icons[idx % icons.length]
              return (
                <ServiceCard
                  key={s.title}
                  title={s.title}
                  description={s.description}
                  example={s.example}
                  icon={Icon}
                />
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
