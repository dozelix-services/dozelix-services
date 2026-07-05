import { Link } from 'react-router-dom'
import { Container } from '@/components/ui/Container'

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <Link to="/" className="text-lg font-semibold text-slate-900">
          Web Services
        </Link>
        <nav className="flex gap-4 text-sm text-slate-600">
          <Link to="/servicios">Servicios</Link>
          <Link to="/casos">Casos</Link>
          <Link to="/sobre-mi">Sobre mí</Link>
          <Link to="/contacto">Contacto</Link>
        </nav>
      </Container>
    </header>
  )
}
