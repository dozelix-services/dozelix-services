import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { Container } from '@/components/ui/Container'

interface NavbarProps {
  isDark: boolean
  toggleTheme: () => void
}

export function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false)

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `font-mono text-xs uppercase tracking-[0.15em] transition-colors ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary'}`

  return (
    <header className="bg-background/80 backdrop-blur border-b border-border sticky top-0 z-50">
      <Container className="flex items-center justify-between py-4">
        <NavLink to="/" className="text-primary font-mono text-sm tracking-[0.2em] uppercase">
          Diavel Services
        </NavLink>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <nav className="flex gap-8">
            <NavLink to="/servicios" className={linkClass}>Servicios</NavLink>
            <NavLink to="/casos" className={linkClass}>Casos</NavLink>
            <NavLink to="/sobre-mi" className={linkClass}>Sobre mí</NavLink>
            <NavLink to="/contacto" className={linkClass}>Contacto</NavLink>
          </nav>
          <button
            onClick={toggleTheme}
            className="p-2 text-foreground hover:text-primary transition-colors border border-border"
            aria-label="Cambiar tema"
          >
            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2 text-foreground hover:text-primary transition-colors border border-border"
            aria-label="Cambiar tema"
          >
            {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>
          <button
            className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-foreground"
            onClick={() => setOpen(true)}
            aria-label="Abrir menú"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </Container>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className={
          `fixed top-0 right-0 z-50 h-full w-64 bg-background border-l border-border transform transition-transform duration-300 md:hidden ` +
          (open ? 'translate-x-0' : 'translate-x-full')
        }
      >
        <div className="flex items-center justify-end p-4">
          <button
            className="p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-foreground"
            onClick={() => setOpen(false)}
            aria-label="Cerrar menú"
          >
            <X className="size-5" />
          </button>
        </div>
        <nav className="flex flex-col gap-2 px-6">
          <NavLink
            to="/servicios"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            <span className="block py-3">Servicios</span>
          </NavLink>
          <NavLink
            to="/casos"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            <span className="block py-3">Casos</span>
          </NavLink>
          <NavLink
            to="/sobre-mi"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            <span className="block py-3">Sobre mí</span>
          </NavLink>
          <NavLink
            to="/contacto"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            <span className="block py-3">Contacto</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
