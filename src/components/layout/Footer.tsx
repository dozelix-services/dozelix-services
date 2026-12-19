import Link from "next/link"
import { Container } from "@/components/ui/Container"
import { siteConfig } from "@/data/site"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-16">
      <Container className="py-8 md:py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          {/* Solo el wordmark en texto, sin logo (pedido de Samuel,
              2026-12-15): el nombre de marca va como texto visible. */}
          <p className="font-display text-lg font-bold tracking-tight text-foreground">
            Dozelix <span className="text-secondary-strong">services</span>
          </p>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground" aria-label="Enlaces del sitio">
            <Link href="/servicios" className="hover:text-primary-strong transition-colors">Servicios</Link>
            <Link href="/sobre-mi" className="hover:text-primary-strong transition-colors">Sobre mí</Link>
            <Link href="/contacto" className="hover:text-primary-strong transition-colors">Contacto</Link>
            <span className="hidden sm:inline text-border">|</span>
            <Link href="/privacidad" className="hover:text-primary-strong transition-colors">Privacidad</Link>
            <Link href="/terminos" className="hover:text-primary-strong transition-colors">Términos</Link>
            <span className="hidden sm:inline text-border">|</span>
            <span>Concepción, Chile</span>
            <a href={`mailto:${siteConfig.contactEmail}`} className="hover:text-primary-strong transition-colors">{siteConfig.contactEmail}</a>
          </div>
        </div>

        <div className="border-t border-border mt-6 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Dozelix services. Todos los derechos reservados.</p>
          <p className="text-muted-foreground">Samuel · Desarrollo web y software · Concepción, Chile</p>
        </div>
      </Container>
    </footer>
  )
}
