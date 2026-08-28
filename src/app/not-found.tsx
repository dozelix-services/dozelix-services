import type { Metadata } from "next"
import Link from "next/link"
import { Container } from "@/components/ui/Container"
import { Button } from "@/components/ui/button"
import { ArrowRight, Home, Search, Mail, FileQuestion } from "lucide-react"

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
}

export default function NotFound() {
  return (
    <section className="py-20 md:py-28 bg-transparent min-h-[70vh] flex items-center">
      <Container>
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="mx-auto flex size-20 items-center justify-center rounded-3xl bg-primary/10 backdrop-blur-md border border-primary/15 text-primary shadow-sm">
            <FileQuestion className="size-10" />
          </div>

          <div className="space-y-3">
            <p className="text-sm font-bold uppercase tracking-widest text-primary">Error 404</p>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-foreground">
              Página no encontrada
            </h1>
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
              La página que buscas no existe o fue movida. Te llevamos de vuelta a los lugares que importan para tu PyME.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/">
              <Button size="lg" className="gap-2 w-full sm:w-auto">
                <Home className="size-4" />
                Volver al inicio
              </Button>
            </Link>
            <Link href="/contacto">
              <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto">
                <Mail className="size-4" />
                Contacto
              </Button>
            </Link>
            <Link href="/servicios">
              <Button size="lg" variant="outline" className="gap-2 w-full sm:w-auto">
                <Search className="size-4" />
                Ver servicios
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>

          <p className="text-xs text-muted-foreground pt-4">
            ¿Crees que es un error? Escríbenos a{" "}
            <a href="mailto:contacto@dozelix.cl" className="text-primary hover:underline font-medium">
              contacto@dozelix.cl
            </a>{" "}
            desde Concepción, Chile.
          </p>
        </div>
      </Container>
    </section>
  )
}
