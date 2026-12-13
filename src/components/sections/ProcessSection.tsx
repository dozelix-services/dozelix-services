import { SectionTitle } from "@/components/sections/SectionTitle"
import { Container } from "@/components/ui/Container"

interface ProcessStep {
  title: string
  description: string
}

const steps: ProcessStep[] = [
  {
    title: "Análisis",
    description:
      "Levantamos requerimientos y objetivos comerciales para proponer la solución más directa y rentable, sin agregar funciones de más.",
  },
  {
    title: "Propuesta cerrada",
    description:
      "Hoja de ruta con etapas, precio total y fecha de entrega por escrito. Sin tecnicismos innecesarios.",
  },
  {
    title: "Desarrollo",
    description:
      "Construimos la plataforma con avances visibles durante el proceso y comunicación constante.",
  },
  {
    title: "Entrega",
    description:
      "Control de calidad en velocidad, seguridad y compatibilidad móvil antes de publicar. Panel y capacitación incluidos.",
  },
]

// Anti-SLOP: orden de trabajo numerado. Sin cajas de icono por paso.
// Hover-reveal (2026-12-13): lavado + barra de acento + desplazamiento leve.
export function ProcessSection() {
  return (
    <section className="border-t border-border py-20 md:py-28">
      <Container>
        <SectionTitle>Procesos</SectionTitle>
        <div className="max-w-3xl">
          {steps.map((step, i) => (
            <div
              key={step.title}
              className="list-row grid gap-2 border-t border-border py-7 last:border-b sm:grid-cols-[64px_1fr] sm:gap-6"
            >
              <p className="list-row-shift font-mono text-sm font-bold text-primary-strong">
                {String(i + 1).padStart(2, "0")}
              </p>
              <div className="list-row-shift">
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}
