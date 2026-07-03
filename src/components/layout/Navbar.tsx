import { Container } from '../ui/Container';

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <a href="/" className="text-lg font-semibold text-slate-900">
          Web Services
        </a>
        <nav className="flex gap-4 text-sm text-slate-600">
          <a href="/servicios">Servicios</a>
          <a href="/casos">Casos</a>
          <a href="/sobre-mi">Sobre mí</a>
          <a href="/contacto">Contacto</a>
        </nav>
      </Container>
    </header>
  );
}
