import { Container } from '@/components/ui/Container'

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#2d2d2d]">
      <Container className="flex flex-col gap-2 py-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#999999] font-mono">© 2026 Diavel Services</p>
        <p className="text-xs text-[#999999] font-mono">Desarrollo web pragmático para PyMEs</p>
      </Container>
    </footer>
  );
}
