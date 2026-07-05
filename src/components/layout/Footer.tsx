import { Container } from '@/components/ui/Container'

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <Container className="flex flex-col gap-2 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Web Services</p>
        <p>Diseño y desarrollo de experiencias digitales.</p>
      </Container>
    </footer>
  );
}
