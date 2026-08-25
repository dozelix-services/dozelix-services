import type { Metadata } from "next"
import Link from "next/link"
import { Container } from "@/components/ui/Container"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { siteConfig } from "@/data/site"

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description:
    "Política de privacidad de dozelix Services en Concepción, Chile. Cómo tratamos datos personales según Ley 19.628 y principios ISO/IEC 27001, 27701 y 29100. Sin venta de datos, agendamiento vía Cal.com.",
  alternates: { canonical: `${siteConfig.url}/privacidad` },
  openGraph: {
    title: `Política de Privacidad | ${siteConfig.name}`,
    description: "Transparencia sobre datos personales, cookies y derechos ARCO en dozelix Services, Concepción.",
    url: `${siteConfig.url}/privacidad`,
  },
}

export default function Privacidad() {
  const lastUpdate = "25 de agosto de 2026"

  return (
    <section className="py-16 md:py-24 bg-background">
      <Container>
        <div className="max-w-3xl mb-12">
          <SectionTitle>Legal</SectionTitle>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground mt-3">
            Política de Privacidad
          </h1>
          <p className="text-sm text-muted-foreground mt-3">
            Última actualización: {lastUpdate} · Responsable: dozelix Services ·{" "}
            <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary hover:underline">
              {siteConfig.contactEmail}
            </a>{" "}
            · Concepción, Biobío, Chile
          </p>
        </div>

        <article className="max-w-3xl prose prose-sm sm:prose-base dark:prose-invert prose-headings:font-bold prose-a:text-primary hover:prose-a:underline">
          <div className="bg-card/40 backdrop-blur-xl border border-white/15 rounded-3xl p-6 sm:p-10 space-y-8 not-prose shadow-[0_8px_32px_rgba(0,0,0,0.06)] dark:bg-card/30 dark:border-white/10">
            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">1. Quiénes somos</h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                <strong className="text-foreground">dozelix Services</strong> es un servicio de desarrollo web y software pragmático para PyMEs, operado por Samuel Mendoza desde{" "}
                <strong className="text-foreground">Concepción, Chile</strong>. Sitio:{" "}
                <a href={siteConfig.url} className="text-primary hover:underline">
                  {siteConfig.url}
                </a>
                . Contacto:{" "}
                <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary hover:underline">
                  {siteConfig.contactEmail}
                </a>
                .
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">2. Qué datos tratamos</h2>
              <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                <li>
                  <strong className="text-foreground">Datos que tú entregas</strong> al agendar vía{" "}
                  <a href="https://cal.com" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
                    Cal.com
                  </a>{" "}
                  (nombre, email, mensaje, zona horaria). Cal.com actúa como encargado de tratamiento.
                </li>
                <li>
                  <strong className="text-foreground">Datos técnicos necesarios</strong>: IP, user-agent, preferencias de tema (light/dark) en `localStorage`, consentimiento de cookies `dozelix:consent`.
                </li>
                <li>
                  <strong className="text-foreground">Analítica anónima (opcional)</strong>: con tu consentimiento, Plausible Analytics sin cookies, sin fingerprinting, agregada y anónima.
                </li>
              </ul>
              <p className="text-xs text-muted-foreground border-l-2 border-primary/30 pl-3">
                No solicitamos RUT, datos bancarios ni documentación sensible vía web. Pagos se gestionan por transferencia/Mercado Pago/WebPay fuera de este sitio.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">3. Finalidades y base legal (Ley 19.628)</h2>
              <p className="text-sm text-muted-foreground">Tratamos datos solo con:</p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li>Tu <strong className="text-foreground">consentimiento</strong> (agendamiento, analítica).</li>
                <li><strong className="text-foreground">Ejecución precontractual</strong> (responder cotizaciones).</li>
                <li><strong className="text-foreground">Interés legítimo</strong> (seguridad, prevención abuso, mejora landing).</li>
              </ul>
              <p className="text-sm text-muted-foreground">Finalidades: gestionar solicitudes, coordinar reuniones, mejorar conversión y cumplir obligaciones legales.</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">4. Estándares ISO/IEC</h2>
              <p className="text-sm text-muted-foreground">
                Nos alineamos a principios de:
              </p>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li><strong className="text-foreground">ISO/IEC 27001</strong> (SGSI): minimización, control de acceso y registro de incidentes.</li>
                <li><strong className="text-foreground">ISO/IEC 27701</strong> (privacidad): registro de tratamientos, retención limitada.</li>
                <li><strong className="text-foreground">ISO/IEC 29100</strong> (marco privacidad): consentimiento, transparencia, calidad y seguridad.</li>
              </ul>
              <p className="text-xs text-muted-foreground">Esto es compromiso de buenas prácticas, no certificación formal, aplicable a esta landing estática sin base de datos propia.</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">5. Cookies</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-xs sm:text-sm border border-border rounded-xl overflow-hidden">
                  <thead className="bg-muted/50">
                    <tr>
                      <th className="p-3 text-left font-bold">Cookie / Storage</th>
                      <th className="p-3 text-left font-bold">Tipo</th>
                      <th className="p-3 text-left font-bold">Duración</th>
                      <th className="p-3 text-left font-bold">Fin</th>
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
                      <td className="p-3 font-medium">Cal.com embed</td>
                      <td className="p-3">Necesaria (tercero)</td>
                      <td className="p-3">Sesión</td>
                      <td className="p-3">Agendamiento</td>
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
              <p className="text-xs text-muted-foreground">Puedes borrar el consentimiento borrando `localStorage` clave `dozelix:consent` en tu navegador.</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">6. Compartición y encargados</h2>
              <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                <li><strong className="text-foreground">Cal.com, Inc.</strong> (agendamiento) — ver su privacidad en cal.com/privacy.</li>
                <li><strong className="text-foreground">Vercel Inc.</strong> (hosting, edge logs, OG image) — vercel.com/legal/privacy.</li>
                <li><strong className="text-foreground">Plausible</strong> (si consientes) — plausible.io/privacy, sin cookies.</li>
              </ul>
              <p className="text-sm text-muted-foreground">No vendemos datos. No hay base de datos propia persistente en esta landing (confirmado: sin `src/app/api`, sin DB).</p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">7. Retención</h2>
              <p className="text-sm text-muted-foreground">
                Conservamos correos y datos de agendamiento solo lo necesario para gestionar tu solicitud (máx. 12 meses) y mínimos técnicos de seguridad. Luego se eliminan o anonimizar.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">8. Tus derechos (ARCO)</h2>
              <p className="text-sm text-muted-foreground">
                Puedes solicitar acceso, rectificación, cancelación u oposición escribiendo a{" "}
                <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary hover:underline">
                  {siteConfig.contactEmail}
                </a>{" "}
                con asunto “Derechos ARCO”. Respondemos en ≤20 días hábiles según Ley 19.628. También puedes reclamar ante tribunales competentes.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">9. Seguridad</h2>
              <p className="text-sm text-muted-foreground">
                Aplicamos HTTPS (HSTS `max-age=63072000`), CSP estricta (`default-src &apos;self&apos;`), `X-Frame-Options DENY`, y principio de minimización. Sin almacenamiento local sensible. En caso de incidente relevante, notificaremos a afectados y autoridad si corresponde.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">10. Transferencias internacionales</h2>
              <p className="text-sm text-muted-foreground">
                Cal.com y Vercel pueden procesar datos fuera de Chile (EE.UU./UE) con cláusulas contractuales y medidas de seguridad. Al usar el sitio y Cal.com consientes esa transferencia para agendar.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-bold text-foreground">11. Menores</h2>
              <p className="text-sm text-muted-foreground">No dirigido a menores de 18. Si detectamos datos de menor sin consentimiento, los eliminamos.</p>
            </section>

            <section className="space-y-3 border-t border-border/60 pt-6">
              <h2 className="text-xl font-bold text-foreground">12. Cambios y contacto</h2>
              <p className="text-sm text-muted-foreground">
                Actualizaremos esta política con nueva fecha arriba. Dudas:{" "}
                <a href={`mailto:${siteConfig.contactEmail}`} className="text-primary hover:underline">
                  {siteConfig.contactEmail}
                </a>{" "}
                — Concepción, Chile. También visita{" "}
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
