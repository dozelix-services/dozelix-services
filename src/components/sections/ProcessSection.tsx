import { SectionTitle } from "@/components/sections/SectionTitle"
import { Card } from "@/components/ui/Card"
import { Search, PenLine, Code2, CheckCircle2 } from "lucide-react"

interface ProcessStep {
  icon: React.ReactNode
  title: string
  description: string
}

const steps: ProcessStep[] = [
  {
    icon: <Search className="size-6 text-primary" />,
    title: "Investigar",
    description:
      "Analizo el problema usando la DB vectorial y el cdigo existente para entender el contexto completo.",
  },
  {
    icon: <PenLine className="size-6 text-primary" />,
    title: "Planificar",
    description:
      "Defino el plan con AGENTS.md, branches de git, conventional commits y milestones claros.",
  },
  {
    icon: <Code2 className="size-6 text-primary" />,
    title: "Implementar",
    description:
      "Ejecuto los cambios siguiendo las convenciones del proyecto y manteniendo la calidad del cdigo.",
  },
  {
    icon: <CheckCircle2 className="size-6 text-primary" />,
    title: "Verificar",
    description:
      "Ejecuto build, lint y tests. Si hay errores, itero hasta que todo pase a produccin.",
  },
]

export function ProcessSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle>Procesos</SectionTitle>

        <div className="grid gap-6 mt-8 md:grid-cols-2">
          {steps.map((step) => (
            <Card key={step.title} className="p-6 flex flex-col space-y-3">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-xl bg-primary/10">
                  {step.icon}
                </div>
                <h3 className="font-mono text-sm uppercase tracking-[0.15em] text-foreground font-bold">
                  {step.title}
                </h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}