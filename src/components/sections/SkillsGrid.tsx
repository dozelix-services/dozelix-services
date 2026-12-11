import { SectionTitle } from "@/components/sections/SectionTitle"
import { SkillBadge } from "@/components/ui/SkillBadge"
import { skills } from "@/data/portfolio/skills"

export function SkillsGrid() {
  return (
    <section className="py-20 md:py-28 bg-transparent">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle>Habilidades</SectionTitle>

        <div className="grid gap-8 md:grid-cols-3 mt-8">
          <div className="space-y-4">
            <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-primary-strong font-bold">
              Lenguajes
            </h3>
            <div className="flex flex-col gap-3">
              {skills.languages.map((skill) => (
                <SkillBadge key={skill.name} skill={skill} />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-primary-strong font-bold">
              Herramientas
            </h3>
            <div className="flex flex-col gap-3">
              {skills.tools.map((skill) => (
                <SkillBadge key={skill.name} skill={skill} />
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-mono text-sm uppercase tracking-[0.2em] text-primary-strong font-bold">
              Bases de Datos
            </h3>
            <div className="flex flex-col gap-3">
              {skills.databases.map((skill) => (
                <SkillBadge key={skill.name} skill={skill} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
