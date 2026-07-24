import { useState, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Sun, Moon } from 'lucide-react'
import { Container } from '@/components/ui/Container'

interface NavbarProps {
  isDark: boolean
  toggleTheme: () => void
}

export function Navbar({ isDark, toggleTheme }: NavbarProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    if (open) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [open])

  const desktopLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-all duration-200 px-4 py-2 rounded-full ${
      isActive
        ? 'bg-primary/20 text-foreground font-semibold shadow-sm'
        : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
    }`

  const mobileLinkClass = ({ isActive }: { isActive: boolean }) =>
    `block w-full text-left text-base font-semibold transition-all duration-200 px-5 py-3 rounded-2xl ${
      isActive
        ? 'bg-primary/20 text-foreground shadow-sm'
        : 'text-muted-foreground hover:text-foreground hover:bg-muted/60'
    }`

  return (
    <header className="bg-background/90 backdrop-blur-md border-b border-border/60 sticky top-0 z-[100] transition-colors">
      <Container className="flex items-center justify-between py-4">
        <NavLink
          to="/"
          className="group flex items-center gap-2 text-foreground font-bold text-base tracking-tight"
        >
          <div className="size-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-extrabold shadow-md transition-transform group-hover:scale-105">
            D
          </div>
          <span>Diavel <span className="text-primary">Services</span></span>
        </NavLink>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-3">
          <nav className="flex items-center gap-1 bg-card/80 border border-border/80 p-1.5 rounded-full shadow-sm">
            <NavLink to="/servicios" className={desktopLinkClass}>Servicios</NavLink>
            <NavLink to="/sobre-mi" className={desktopLinkClass}>Sobre mí</NavLink>
            <NavLink to="/contacto" className={desktopLinkClass}>Contacto</NavLink>
          </nav>
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full text-foreground hover:bg-card border border-border/80 transition-all shadow-sm hover:scale-105"
            aria-label="Cambiar tema"
          >
            {isDark ? <Sun className="size-4 text-amber-400" /> : <Moon className="size-4 text-amber-700" />}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full text-foreground hover:bg-card border border-border/80 transition-all shadow-sm"
            aria-label="Cambiar tema"
          >
            {isDark ? <Sun className="size-4 text-amber-400" /> : <Moon className="size-4 text-amber-700" />}
          </button>
          <button
            className="p-2.5 rounded-full min-w-[44px] min-h-[44px] flex items-center justify-center text-foreground bg-card border border-border/80 shadow-sm"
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
          className="fixed inset-0 z-[999] bg-black/60 backdrop-blur-sm md:hidden transition-opacity"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sliding Side Drawer (Bandeja Desplegable Lateral Estándar) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menú de navegación"
        className={
          `fixed top-0 right-0 z-[1000] h-full w-72 max-w-[80vw] bg-card border-l border-border shadow-2xl transform transition-transform duration-300 ease-in-out md:hidden p-6 flex flex-col justify-between rounded-l-3xl ` +
          (open ? 'translate-x-0' : 'translate-x-full')
        }
      >
        <div>
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-border/60">
            <div className="flex items-center gap-2">
              <div className="size-7 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-extrabold text-xs">
                D
              </div>
              <span className="font-bold text-sm text-foreground">Navegación</span>
            </div>
            <button
              className="p-2.5 rounded-full min-w-[44px] min-h-[44px] flex items-center justify-center text-foreground bg-background border border-border shadow-sm hover:bg-muted transition-colors"
              onClick={() => setOpen(false)}
              aria-label="Cerrar menú"
            >
              <X className="size-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-2">
            <NavLink
              to="/servicios"
              className={mobileLinkClass}
              onClick={() => setOpen(false)}
            >
              Servicios
            </NavLink>
            <NavLink
              to="/sobre-mi"
              className={mobileLinkClass}
              onClick={() => setOpen(false)}
            >
              Sobre mí
            </NavLink>
            <NavLink
              to="/contacto"
              className={mobileLinkClass}
              onClick={() => setOpen(false)}
            >
              Contacto
            </NavLink>
          </nav>
        </div>

        <div className="text-xs text-muted-foreground text-center py-4 border-t border-border/60">
          Diavel Services © {new Date().getFullYear()}
        </div>
      </div>
    </header>
  )
}
