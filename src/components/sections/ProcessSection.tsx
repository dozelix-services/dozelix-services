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
    title: "1. Análisis y Diagnóstico",
    description:
      "Evaluamos a fondo los requerimientos de tu negocio y tus objetivos comerciales para proponer la solución más directa, eficiente y rentable.",
  },
  {
    icon: <PenLine className="size-6 text-primary" />,
    title: "2. Planificación Pragmática",
    description:
      "Establecemos una hoja de ruta clara con etapas definidas, costos transparentes y fechas exactas de entrega, sin tecnicismos innecesarios.",
  },
  {
    icon: <Code2 className="size-6 text-primary" />,
    title: "3. Desarrollo Ágil",
    description:
      "Construimos tu plataforma web o sistema con tecnología moderna y rápida, manteniendo comunicación constante sobre los avances del proyecto.",
  },
  {
    icon: <CheckCircle2 className="size-6 text-primary" />,
    title: "4. Pruebas y Lanzamiento",
    description:
      "Realizamos un control de calidad exhaustivo en velocidad, seguridad y compatibilidad móvil antes de publicar tu proyecto en producción.",
  },
]

export function ProcessSection() {
  return (
    <section className="py-20 md:py-28 bg-transparent">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle>Procesos</SectionTitle>

        <div className="grid gap-6 mt-8 md:grid-cols-2">
          {steps.map((step) => (
            <Card key={step.title} className="p-6 flex flex-col space-y-3">
              <div className="flex items-center gap-4">
                <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 backdrop-blur-md border border-primary/15 shrink-0 shadow-sm">
                  {step.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-foreground">
                  {step.title}
                </h3>
              </div>
              <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed font-normal pt-1">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
