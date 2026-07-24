import { Container } from '@/components/ui/Container'
import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <Container className="py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="size-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-extrabold shadow-md">
                D
              </div>
              <span className="font-bold text-base text-foreground tracking-tight">Diavel <span className="text-primary">Services</span></span>
            </div>
            <p className="text-sm text-muted-foreground max-w-sm leading-relaxed">
              Soluciones digitales profesionales, páginas web y sistemas a medida para impulsar PyMEs en Chile con un diseño excepcional y sin rodeos.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-foreground mb-4">Navegación</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><Link to="/servicios" className="hover:text-primary transition-colors">Servicios</Link></li>
              <li><Link to="/sobre-mi" className="hover:text-primary transition-colors">Sobre mí</Link></li>
              <li><Link to="/contacto" className="hover:text-primary transition-colors">Contacto</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm text-foreground mb-4">Contacto</h4>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              <li><span>Chile</span></li>
              <li><a href="mailto:wsamuelixyw@gmail.com" className="hover:text-primary transition-colors">wsamuelixyw@gmail.com</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border/60 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} Diavel Services. Todos los derechos reservados.</p>
          <p className="text-primary font-medium">Hecho para PyMEs que quieren destacar.</p>
        </div>
      </Container>
    </footer>
  )
}
