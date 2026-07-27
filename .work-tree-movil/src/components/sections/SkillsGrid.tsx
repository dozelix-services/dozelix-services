import { Badge } from "@/components/ui/Badge"
import { SectionTitle } from "@/components/sections/SectionTitle"
import { skills } from "@/data/portfolio/skills"

export function SkillsGrid() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle>Habilidades</SectionTitle>

        <div className="grid gap-8 md:grid-cols-3 mt-8">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
              Lenguajes
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.languages.map((lang) => (
                <Badge key={lang} className="text-xs font-medium">
                  {lang}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
              Herramientas
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.tools.map((tool) => (
                <Badge key={tool} className="text-xs font-medium">
                  {tool}
                </Badge>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-primary">
              Bases de Datos
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills.databases.map((db) => (
                <Badge key={db} className="text-xs font-medium">
                  {db}
                </Badge>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}