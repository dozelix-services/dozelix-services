import type { Metadata } from "next"
import Link from "next/link"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { siteConfig } from "@/data/site"

export const metadata: Metadata = {
  title: "Términos y Condiciones",
  description:
    "Términos y condiciones de dozelix Services, Concepción, Chile. Alcance del servicio, propiedad intelectual, pagos, garantías, limitación de responsabilidad y jurisdicción. Alineado a buenas prácticas ISO/IEC.",
  alternates: { canonical: `${siteConfig.url}/terminos` },
  openGraph: {
    title: `Términos y Condiciones | ${siteConfig.name}`,
    description: "Condiciones de uso y contratación de servicios web para PyMEs en Chile.",
    url: `${siteConfig.url}/terminos`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Términos y Condiciones | ${siteConfig.name}`,
    description: "Condiciones de uso y contratación de servicios web para PyMEs en Chile.",
  },
}

export default function Terminos() {
  const lastUpdate = "25 de agosto de 2026"

  return (
    <section className="py-16 md:py-24 bg-background">
      <Container>
        <div className="max-w-3xl mb-12">
          <SectionTitle>Legal</SectionTitle>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mt-3">
            Términos y Condiciones
          </h1>
          <p className="text-sm text-muted-foreground mt-3">
            Última actualización: {lastUpdate} · dozelix Services · Concepción, Chile ·{" "}
            <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary-strong hover:underline">
              {siteConfig.contactEmail}
            </a>
          </p>
        </div>

        <article className="max-w-3xl">
          <div className="bg-card/80 border border-border/40 rounded-3xl p-6 sm:p-10 space-y-8 shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">1. Objeto</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                Estos Términos regulan el uso del sitio{" "}
                <a href={siteConfig.url} className="text-primary-strong hover:underline">
                  {siteConfig.url}
                </a>{" "}
                y la prestación de servicios de desarrollo web, e-commerce y sistemas a medida por{" "}
                <strong className="text-foreground">dozelix Services</strong> (Samuel Mendoza) a PyMEs y personas en Chile.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">2. Capacidad y aceptación</h2>
              <p className="text-sm text-muted-foreground">
                Al navegar, agendar vía Cal.com o solicitar cotización aceptas estos Términos. Debes ser mayor de 18 y actuar en representación legítima de tu organización.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">3. Servicios (landing informativa)</h2>
              <p className="text-sm text-muted-foreground">
                Esta web es una <strong className="text-foreground">landing informativa</strong>. No hay tienda ni pagos in-site. La contratación se formaliza por propuesta escrita (email/Cal) con alcance, plazos, entregables y precio. Sin propuesta aceptada no hay vínculo contractual.
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li>Desarrollo web corporativo, landing, e-commerce, sistemas a medida.</li>
                <li>Plazos referenciales 5-10 días hábiles (landing) y 2-4 semanas (proyectos mayores), contados desde entrega de contenidos y pago inicial.</li>
                <li>Hosting recomendado Vercel; dominio .cl/.com a nombre del cliente.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">4. Cotizaciones y pagos</h2>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li>Moneda CLP (transferencia) y/o pasarelas Mercado Pago/WebPay cuando se acuerde. Valores + IVA si corresponde.</li>
                <li>Esquema habitual 50% inicio / 50% entrega, salvo acuerdo distinto.</li>
                <li>Retrasos por falta de contenidos del cliente pausan plazos sin responsabilidad para dozelix.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">5. Obligaciones del cliente</h2>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li>Entregar textos, imágenes y accesos con derechos de uso.</li>
                <li>Validar entregables en ≤5 días hábiles; silencio se entiende aprobado.</li>
                <li>No usar el servicio para spam, phishing o contenido ilegal.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">6. Propiedad intelectual</h2>
              <p className="text-sm text-muted-foreground">
                El código entregado y personalizaciones son de tu propiedad tras pago total, salvo librerías open source y componentes genéricos. El sitio y marca dozelix siguen siendo de su titular. No se cede derecho a revender plantillas base como propias.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">7. Estándares y calidad (ISO/IEC)</h2>
              <p className="text-sm text-muted-foreground">
                Trabajamos con buenas prácticas inspiradas en{" "}
                <strong className="text-foreground">ISO/IEC 27001 (seguridad), 25010 (calidad software) y 29100 (privacidad)</strong>: control de cambios, backups, revisión de vulnerabilidades y pruebas en móvil/velocidad antes de lanzar. Sin certificación formal, pero con compromiso de mejora continua.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">8. Garantías y soporte</h2>
              <p className="text-sm text-muted-foreground">
                Garantía de 30 días por defectos de construcción imputables. No cubre cambios de alcance, contenido nuevo, mal uso o servicios de terceros (hosting, dominio, Cal.com). Soporte posterior se cotiza aparte.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">9. Disponibilidad y enlaces</h2>
              <p className="text-sm text-muted-foreground">
                Procuramos disponibilidad alta (Vercel), pero no garantizamos uptime 100%. Enlaces a GitHub o Cal.com son de terceros bajo sus términos.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">10. Limitación de responsabilidad</h2>
              <p className="text-sm text-muted-foreground">
                En la medida permitida por ley chilena, la responsabilidad se limita al monto pagado por el servicio que originó el reclamo. No respondemos por lucro cesante indirecto o pérdida de datos si el cliente no respalda. Nada aquí limita derechos irrenunciables del consumidor (Ley 19.496 si aplica como consumidor final).
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">11. Privacidad</h2>
              <p className="text-sm text-muted-foreground">
                El tratamiento de datos se rige por la{" "}
                <Link href="/privacidad" className="text-primary-strong hover:underline">
                  Política de Privacidad
                </Link>{" "}
                (Ley 19.628, principios ISO/IEC 27701). Al usar Cal.com aceptas su tratamiento como encargado.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">12. Modificaciones</h2>
              <p className="text-sm text-muted-foreground">
                Podemos actualizar estos Términos con nueva fecha arriba. Cambios relevantes se comunican en el sitio. El uso continuado implica aceptación.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">13. Ley y jurisdicción</h2>
              <p className="text-sm text-muted-foreground">
                Rigen leyes de <strong className="text-foreground">Chile</strong>. Para conflictos, competencia de tribunales de <strong className="text-foreground">Concepción, Región del Biobío</strong>, sin perjuicio de mediación previa de buena fe por correo a{" "}
                <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary-strong hover:underline">
                  {siteConfig.contactEmail}
                </a>
                .
              </p>
            </section>

            <section className="space-y-3 border-t border-border/60 pt-6">
              <h2 className="text-xl font-bold text-foreground">14. Contacto</h2>
              <p className="text-sm text-muted-foreground">
                Dudas:{" "}
                <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary-strong hover:underline">
                  {siteConfig.contactEmail}
                </a>{" "}
                · Concepción, Chile ·{" "}
                <Link href="/contacto" className="text-primary-strong hover:underline">
                  Agendar reunión
                </Link>
                .
              </p>
            </section>
          </div>

          <div className="mt-8 flex gap-3">
            <Link href="/privacidad" className="text-sm text-primary-strong hover:underline font-medium">
              Ver Privacidad →
            </Link>
            <Link href="/contacto" className="text-sm text-primary-strong hover:underline font-medium">
              Contacto →
            </Link>
          </div>
        </article>
      </Container>
    </section>
  )
}
