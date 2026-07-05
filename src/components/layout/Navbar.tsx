import { NavLink } from 'react-router-dom'
import { Container } from '@/components/ui/Container'

export function Navbar() {
  return (
    <header className="bg-[#0a0a0a]/80 backdrop-blur border-b border-[#2d2d2d]">
      <Container className="flex items-center justify-between py-4">
        <NavLink to="/" className="text-[#00ff41] font-mono text-sm tracking-[0.2em] uppercase">
          Diavel Services
        </NavLink>
        <nav className="flex gap-8">
          <NavLink
            to="/servicios"
            className={({ isActive }) =>
              `font-mono text-xs uppercase tracking-[0.15em] transition-colors ${isActive ? 'text-[#00ff41]' : 'text-[#999999] hover:text-[#00ff41]'}`
            }
          >
            Servicios
          </NavLink>
          <NavLink
            to="/casos"
            className={({ isActive }) =>
              `font-mono text-xs uppercase tracking-[0.15em] transition-colors ${isActive ? 'text-[#00ff41]' : 'text-[#999999] hover:text-[#00ff41]'}`
            }
          >
            Casos
          </NavLink>
          <NavLink
            to="/sobre-mi"
            className={({ isActive }) =>
              `font-mono text-xs uppercase tracking-[0.15em] transition-colors ${isActive ? 'text-[#00ff41]' : 'text-[#999999] hover:text-[#00ff41]'}`
            }
          >
            Sobre mí
          </NavLink>
          <NavLink
            to="/contacto"
            className={({ isActive }) =>
              `font-mono text-xs uppercase tracking-[0.15em] transition-colors ${isActive ? 'text-[#00ff41]' : 'text-[#999999] hover:text-[#00ff41]'}`
            }
          >
            Contacto
          </NavLink>
        </nav>
      </Container>
    </header>
  )
}
