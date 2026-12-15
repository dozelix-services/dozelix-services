import { SectionTitle } from "@/components/sections/SectionTitle"
import { SkillBadge } from "@/components/ui/SkillBadge"
import { skills } from "@/data/portfolio/skills"
import type { SkillItem } from "@/types/portfolio"

// Replanteada (2026-12-12): no son «habilidades» de una persona —eso
// sonaba a portafolio personal— sino el stack de producción de la SpA:
// con qué construye y opera la tienda cada servicio del catálogo.
// Grupos por tipo real: lenguajes ≠ frameworks/librerías ≠ herramientas
// y plataformas ≠ bases de datos (antes todo caía en «Herramientas»).
const grupos: Array<{ titulo: string; items: SkillItem[] }> = [
  { titulo: "Frameworks y librerías", items: skills.frameworks },
  { titulo: "Herramientas y plataformas", items: skills.tools },
  { titulo: "Bases de datos", items: skills.databases },
]

export function SkillsGrid() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle>Stack de la tienda</SectionTitle>
        <p className="max-w-2xl text-base text-muted-foreground leading-relaxed">
          Frameworks, herramientas y bases de datos — construidos sobre Python, JavaScript y TypeScript — con los que Dozelix services entrega cada proyecto del catálogo.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 mt-10">
          {grupos.map((grupo) => (
            <div key={grupo.titulo} className="space-y-4">
              <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-primary-strong font-bold">
                {grupo.titulo}
              </h3>
              <div className="flex flex-col gap-3">
                {grupo.items.map((skill) => (
                  <SkillBadge key={skill.name} skill={skill} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
