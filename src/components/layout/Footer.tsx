import { Container } from '@/components/ui/Container'

export function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <Container className="flex flex-col gap-2 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground font-mono">© 2026 Diavel Services</p>
        <p className="text-xs text-muted-foreground font-mono">Desarrollo web pragmático para PyMEs</p>
      </Container>
    </footer>
  );
}
