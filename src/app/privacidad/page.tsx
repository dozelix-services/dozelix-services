import type { Metadata } from "next"
import Link from "next/link"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { siteConfig } from "@/data/site"

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Política de privacidad de dozelix Services SpA en Concepción, Chile. Datos personales, Cal.com, Plausible Analytics, derechos ARCO y Ley 19.628.",
  alternates: { canonical: `${siteConfig.url}/privacidad` },
  openGraph: {
    title: `Política de Privacidad | ${siteConfig.name}`,
    description: "Transparencia sobre datos personales, cookies y derechos ARCO en dozelix Services SpA.",
    url: `${siteConfig.url}/privacidad`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Política de Privacidad | ${siteConfig.name}`,
    description: "Transparencia sobre datos personales, cookies y derechos ARCO en dozelix Services SpA.",
  },
}

export default function Privacidad() {
  const lastUpdate = "28 de agosto de 2026"

  return (
    <section className="py-16 md:py-24 bg-background">
      <Container>
        <div className="max-w-3xl mb-12">
          <SectionTitle>Documento Legal</SectionTitle>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mt-3">
            Política de Privacidad
          </h1>
          <p className="text-sm text-muted-foreground mt-3">
            Última actualización: {lastUpdate} · Responsable: dozelix Services SpA ·{" "}
            <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary hover:underline">
              {siteConfig.contactEmail}
            </a>{" "}
            · Concepción, Biobío, Chile
          </p>
        </div>

        <article className="max-w-3xl prose prose-sm sm:prose-base dark:prose-invert prose-headings:font-bold prose-a:text-primary hover:prose-a:underline">
          <div className="bg-card/40 backdrop-blur-xl border border-border/40 rounded-3xl p-6 sm:p-10 space-y-8 not-prose shadow-[0_8px_32px_rgba(0,0,0,0.06)] dark:bg-card/30 dark:border-white/10">

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">1. Responsable del tratamiento</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                <strong className="text-foreground">dozelix Services SpA</strong> es responsable del tratamiento de los datos personales recopilados en{" "}
                <a href={siteConfig.url} className="text-primary hover:underline">
                  {siteConfig.url}
                </a>
                , operado desde{" "}
                <strong className="text-foreground">Concepción, Biobío, Chile</strong>.
                Contacto directo:{" "}
                <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary hover:underline">
                  {siteConfig.contactEmail}
                </a>.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">2. Datos que recopilamos</h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                <li>
                  <strong className="text-foreground">Datos que tú entregas</strong> al agendar vía{" "}
                  <a href="https://cal.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Cal.com
                  </a>{" "}
                  (nombre, email, mensaje, zona horaria). Cal.com actúa como encargado del tratamiento de estos datos.
                </li>
                <li>
                  <strong className="text-foreground">Datos técnicos necesarios</strong> para el funcionamiento del sitio: dirección IP, user-agent y preferencias de tema (light/dark) almacenadas en `localStorage`.
                </li>
                <li>
                  <strong className="text-foreground">Analítica anónima (opcional)</strong>: con tu consentimiento explícito,{" "}
                  <a href="https://plausible.io" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Plausible Analytics
                  </a>{" "}
                  recopila métricas agregadas y anónimas. No utiliza cookies ni técnicas de fingerprinting.
                </li>
              </ul>
              <p className="text-xs text-muted-foreground border-l-2 border-primary/30 pl-3">
                No solicitamos RUT, datos bancarios ni documentación sensible a través del sitio. Los pagos se gestionan por transferencia o pasarelas externas fuera de esta plataforma.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">3. Finalidad del tratamiento</h2>
              <p className="text-sm text-muted-foreground">
                Los datos personales se utilizan exclusivamente para:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li>Responder consultas y solicitudes de información.</li>
                <li>Elaborar y enviar cotizaciones de servicios.</li>
                <li>Coordinar reuniones y agendamientos a través de Cal.com.</li>
                <li>Medir el rendimiento y mejorar la experiencia del sitio (métricas anónimas).</li>
                <li>Cumplir obligaciones legales aplicables.</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-2">
                <strong className="text-foreground">No vendemos, cedemos ni compartimos</strong> tus datos personales con terceros para fines comerciales o de marketing. No utilizamos tu información para envío de publicidad no solicitada (spam).
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">4. Base legal</h2>
              <p className="text-sm text-muted-foreground">
                El tratamiento de datos se fundamenta en:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li>Tu <strong className="text-foreground">consentimiento</strong> para agendamiento y analítica (Revocable en cualquier momento).</li>
                <li><strong className="text-foreground">Ejecución precontractual</strong> para responder cotizaciones y coordinar servicios.</li>
                <li><strong className="text-foreground">Interés legítimo</strong> para seguridad del sitio, prevención de abuso y mejora continua.</li>
                <li><strong className="text-foreground">Obligación legal</strong> cuando aplique normativa tributaria o civil vigente.</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-2">
                Nos ajustamos a la <strong className="text-foreground">Ley N° 19.628</strong> sobre protección de la vida privada de Chile. La futura <strong className="text-foreground">Ley 21.719</strong> (vigente desde 2026) refuerza derechos y crea la Agencia de Protección de Datos Personales — nos comprometemos a cumplirla íntegramente.
              </p>
              <p className="text-xs text-muted-foreground border-l-2 border-primary/30 pl-3">
                Al igualar principios de las normas ISO/IEC 27701 y 29100, aplicamos minimización, transparencia, seguridad y control de acceso a datos. Esto es compromiso de buenas prácticas, no certificación formal.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">5. Transferencia de datos a terceros</h2>
              <p className="text-sm text-muted-foreground">
                Trabajamos con proveedores de tecnología que actúan como <strong className="text-foreground">encargados del tratamiento</strong> bajo contrato y medidas de seguridad:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li><strong className="text-foreground">Cal.com, Inc.</strong> — Agendamiento de reuniones. Política de privacidad:{" "}
                  <a href="https://cal.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    cal.com/privacy
                  </a>
                </li>
                <li><strong className="text-foreground">Vercel Inc.</strong> — Hosting, edge logs y generación de imágenes OG. Política de privacidad:{" "}
                  <a href="https://vercel.com/legal/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    vercel.com/legal/privacy
                  </a>
                </li>
                <li><strong className="text-foreground">Plausible Insights OÜ</strong> — Analítica web cookieless (solo si consientes). Política de privacidad:{" "}
                  <a href="https://plausible.io/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    plausible.io/privacy
                  </a>
                </li>
              </ul>
              <p className="text-sm text-muted-foreground mt-2">
                Estos servicios pueden procesar datos fuera de Chile (Estados Unidos / Unión Europea) bajo cláusulas contractuales que garantizan estándares de seguridad equivalentes. Al agendar vía Cal.com, consientes esa transferencia para la prestación del servicio.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">6. Conservación de datos</h2>
              <p className="text-sm text-muted-foreground">
                Conservamos los datos solo el tiempo necesario para cumplir las finalidades descritas:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li><strong className="text-foreground">Datos de contacto y agendamiento</strong>: máximo 12 meses desde la última gestión. Luego se eliminan o anonimizan de forma irreversible.</li>
                <li><strong className="text-foreground">Consentimiento de cookies</strong> (`dozelix:consent` en `localStorage`): 1 año.</li>
                <li><strong className="text-foreground">Cal.com</strong>: datos de sesión según política de Cal.com.</li>
                <li><strong className="text-foreground">Plausible Analytics</strong>: métricas agregadas sin identificación personal. Sin retención de datos individuales.</li>
                <li><strong className="text-foreground">Logs técnicos Vercel</strong>: retención según configuración estándar de Vercel.</li>
              </ul>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">7. Derechos del usuario</h2>
              <p className="text-sm text-muted-foreground">
                En cumplimiento de la Ley N° 19.628, tienes derecho a:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li><strong className="text-foreground">Acceso</strong>: conocer qué datos tenemos sobre ti.</li>
                <li><strong className="text-foreground">Rectificación</strong>: corregir datos inexactos o incompletos.</li>
                <li><strong className="text-foreground">Cancelación</strong>: solicitar eliminación de tus datos.</li>
                <li><strong className="text-foreground">Oposición</strong>: oponerte al tratamiento de tus datos para fines específicos.</li>
                <li><strong className="text-foreground">Portabilidad</strong> (Ley 21.719): recibir tus datos en formato estructurado.</li>
              </ul>
              <p className="text-sm text-muted-foreground mt-2">
                Para ejercer estos derechos, envía un correo a{" "}
                <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary hover:underline">
                  {siteConfig.contactEmail}
                </a>{" "}
                con asunto <strong className="text-foreground">&ldquo;Derechos ARCO&rdquo;</strong>. Responderemos en un plazo máximo de <strong className="text-foreground">20 días hábiles</strong> conforme a la legislación vigente. También puedes presentar un reclamo ante los tribunales competentes.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">8. Uso de Cookies</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="p-3 text-left font-bold">Cookie / Storage</th>
                      <th className="p-3 text-left font-bold">Tipo</th>
                      <th className="p-3 text-left font-bold">Duración</th>
                      <th className="p-3 text-left font-bold">Finalidad</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    <tr>
                      <td className="p-3 font-medium">dozelix:consent</td>
                      <td className="p-3">Necesaria (localStorage)</td>
                      <td className="p-3">1 año</td>
                      <td className="p-3">Guardar tu elección de cookies</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">dozelix:theme</td>
                      <td className="p-3">Funcional (localStorage)</td>
                      <td className="p-3">Persistente</td>
                      <td className="p-3">Recordar preferencia de tema (light/dark)</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Cal.com embed</td>
                      <td className="p-3">Necesaria (tercero)</td>
                      <td className="p-3">Sesión</td>
                      <td className="p-3">Agendamiento de reuniones</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-medium">Plausible</td>
                      <td className="p-3">Analítica (opcional, sin cookies)</td>
                      <td className="p-3">—</td>
                      <td className="p-3">Medir visitas anónimas solo si aceptas</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Puedes desactivar o eliminar las cookies y el almacenamiento local desde la configuración de tu navegador. Para borrar el consentimiento de analítica, elimina la clave <code className="text-xs bg-muted/50 px-1.5 py-0.5 rounded">dozelix:consent</code> de <code className="text-xs bg-muted/50 px-1.5 py-0.5 rounded">localStorage</code>.
              </p>
            </section>

            <section className="space-y-3 border-t border-border/60 pt-6">
              <h2 className="text-xl font-bold text-foreground">9. Cambios en la política</h2>
              <p className="text-sm text-muted-foreground">
                Esta política puede actualizarse para reflejar cambios en nuestras prácticas o en la legislación aplicable. Cualquier modificación se publicará con la fecha de última actualización en el encabezado de este documento, vigente desde su publicación en{" "}
                <a href={`${siteConfig.url}/privacidad`} className="text-primary hover:underline">
                  {siteConfig.url}/privacidad
                </a>
                . El uso continuado del sitio implica aceptación de los cambios.
              </p>
              <p className="text-sm text-muted-foreground mt-2">
                Para dudas o consultas, contáctanos directamente en{" "}
                <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary hover:underline">
                  {siteConfig.contactEmail}
                </a>{" "}
                — Concepción, Chile. También puedes consultar nuestros{" "}
                <Link href="/terminos" className="text-primary hover:underline">
                  Términos y Condiciones
                </Link>
                .
              </p>
            </section>

          </div>

          <div className="mt-8 flex gap-3">
            <Link href="/terminos" className="text-sm text-primary hover:underline font-medium">
              Ver Términos →
            </Link>
            <Link href="/contacto" className="text-sm text-primary hover:underline font-medium">
              Contacto →
            </Link>
          </div>
        </article>
      </Container>
    </section>
  )
}
