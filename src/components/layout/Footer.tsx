import Link from "next/link"
import { Container } from "@/components/ui/Container"

export function Footer() {
  return (
    <footer className="bg-card/30 backdrop-blur-xl border-t border-border mt-16 dark:bg-card/20 dark:border-white/10">
      <Container className="py-8 md:py-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="size-7 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-extrabold shadow-md text-xs">
              D
            </div>
            <span className="font-bold text-sm text-foreground tracking-tight">dozelix <span className="text-primary">Services</span></span>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground" aria-label="Enlaces del sitio">
            <Link href="/servicios" className="hover:text-primary transition-colors">Servicios</Link>
            <Link href="/sobre-mi" className="hover:text-primary transition-colors">Sobre mí</Link>
            <Link href="/contacto" className="hover:text-primary transition-colors">Contacto</Link>
            <span className="hidden sm:inline text-border">|</span>
            <Link href="/privacidad" className="hover:text-primary transition-colors">Privacidad</Link>
            <Link href="/terminos" className="hover:text-primary transition-colors">Términos</Link>
            <span className="hidden sm:inline text-border">|</span>
            <span>Concepción, Chile</span>
            <a href="mailto:contacto@dozelix.cl" className="hover:text-primary transition-colors">contacto@dozelix.cl</a>
          </div>
        </div>

        <div className="border-t border-border mt-6 pt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-muted-foreground dark:border-white/10">
          <p>© {new Date().getFullYear()} dozelix Services. Todos los derechos reservados.</p>
          <p className="text-primary font-medium">Hecho para PyMEs que quieren destacar.</p>
        </div>
      </Container>
    </footer>
  )
}
