import { useState } from "react";
import { GlitchText } from "@/components/portafolio/GlitchText";
import { SkillBar } from "@/components/portafolio/SkillBar";
import { ProjectCard } from "@/components/portafolio/ProjectCard";
import { TypeWriter } from "@/components/ui/TypeWriter";
import { Container } from "@/components/ui/Container";
import { SectionTitle } from "@/components/sections/SectionTitle";
import { aboutDetails } from "@/data/portafolio/site";
import { languages, tools, databases, learning } from "@/data/portafolio/skills";
import { projects } from "@/data/portafolio/proyectos";

export function Portafolio() {
  const [showActions, setShowActions] = useState(false);

  return (
    <div className="divide-y divide-border">
      <section className="min-h-screen flex flex-col justify-center py-20 md:py-32">
        <Container>
          <div className="mb-6">
            <span className="font-mono text-[11px] tracking-[0.3em] text-muted-foreground">
              {"> "}SISTEMA INICIADO / <span className="text-secondary font-bold">READY_FOR_MORE</span>
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl md:text-8xl font-bold leading-tight tracking-tight mb-2">
            <GlitchText text="SAMUEL" tag="span" className="block text-[#ffb700]" />
            <span className="block text-primary">MENDOZA</span>
          </h1>
          <div className="mt-6 mb-12 max-w-md text-base text-muted-foreground leading-relaxed">
            <TypeWriter
              text="Analista Programador · INACAP 2026 · Desarrollador con foco en Python, APIs REST y bases de datos relacionales."
              speed={28}
              onDone={() => setShowActions(true)}
            />
          </div>
          {showActions && (
            <div className="flex gap-4 flex-wrap">
              <a
                href="#proyectos-portafolio"
                className="inline-flex items-center justify-center font-mono text-xs uppercase tracking-[0.2em] px-7 py-3 border border-primary text-primary bg-transparent transition-all duration-250 hover:bg-primary hover:text-background hover:shadow-[0_0_15px_rgba(0,255,65,0.4)]"
              >
                Ver proyectos →
              </a>
              <a
                href="/contacto"
                className="inline-flex items-center justify-center font-mono text-xs uppercase tracking-[0.2em] px-7 py-3 border border-border text-foreground bg-transparent transition-all duration-250 hover:border-foreground hover:bg-card"
              >
                Contacto
              </a>
            </div>
          )}
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <SectionTitle>Sobre mí</SectionTitle>
          <div className="grid gap-12 md:grid-cols-2 mt-8">
            <div>
              <p className="text-sm text-muted-foreground font-mono leading-relaxed mb-6">
                Desarrollador de software en formación, próximo a titularme como{" "}
                <span className="text-foreground font-semibold">
                  Analista Programador en INACAP (2026)
                </span>
                . Me apasiona construir soluciones eficientes, de bajo consumo de recursos y código limpio.
              </p>
              <p className="text-sm text-muted-foreground font-mono leading-relaxed mb-6">
                Mi enfoque actual está en Python, consumo de APIs REST, bases de datos relacionales y no relacionales, con interés creciente en ciberseguridad defensiva.
              </p>
              <p className="text-sm text-muted-foreground font-mono leading-relaxed">
                Fuera del código: open source, trabajo en equipo, música, ajedrez y deportes de contacto.
              </p>
            </div>
            <div>
              {aboutDetails.map((detail, idx) => (
                <div key={idx} className="flex justify-between py-3.5 border-b border-border text-sm">
                  <span className="text-muted-foreground tracking-[0.05em]">{detail.label}</span>
                  <span className="text-secondary">{detail.value}</span>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <SectionTitle>Habilidades</SectionTitle>
          <div className="grid gap-12 md:grid-cols-3 mt-8">
            <div>
              <p className="text-[10px] tracking-[0.3em] text-secondary uppercase mb-7">// Lenguajes</p>
              <div className="flex flex-col gap-4">
                {languages.map((s) => (
                  <SkillBar key={s.name} label={s.name} level={s.level} />
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.3em] text-secondary uppercase mb-7">// Herramientas</p>
              <div className="flex flex-col gap-4">
                {tools.map((s) => (
                  <SkillBar key={s.name} label={s.name} level={s.level} />
                ))}
              </div>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.3em] text-secondary uppercase mb-7">// Bases de Datos</p>
              <div className="grid grid-cols-2 gap-3">
                {databases.map((db) => (
                  <div
                    key={db.name}
                    className="border border-border bg-card p-4 relative transition-colors hover:border-secondary hover:bg-[rgba(0,180,216,0.04)]"
                  >
                    <span className="block text-[9px] text-muted-foreground tracking-[0.15em] mb-1">
                      {db.type.toUpperCase()}
                    </span>
                    <span className="block text-sm text-foreground">{db.name}</span>
                    <span className="absolute top-2 right-2.5 text-[8px] text-primary">●</span>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <p className="text-[10px] tracking-[0.3em] text-muted-foreground uppercase mb-4">// Aprendiendo</p>
                <div className="flex flex-wrap gap-2">
                  {learning.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] text-purple-600 border border-dashed border-purple-600 px-2.5 py-1 tracking-[0.05em] rounded-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section id="proyectos-portafolio" className="py-16 md:py-20">
        <Container>
          <SectionTitle>Proyectos</SectionTitle>
          <div className="flex flex-col gap-[2px] mt-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
          <div className="mt-10 text-center">
            <a
              href="https://github.com/dozelix?tab=repositories"
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs tracking-[0.2em] text-muted-foreground no-underline border-b border-dashed border-border pb-0.5 transition-colors hover:text-primary hover:border-primary"
            >
              Ver todos los repositorios en GitHub →
            </a>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <div className="border border-border bg-card p-8 md:p-12 text-center">
            <h2 className="font-mono text-2xl md:text-3xl font-semibold text-foreground">¿Listo para trabajar juntos?</h2>
            <p className="mx-auto mt-4 max-w-2xl text-muted-foreground font-mono text-sm">
              Si te interesa mi perfil o querés colaborar en algún proyecto, estoy abierto a conversar.
            </p>
            <div className="mt-8 flex justify-center gap-4 flex-wrap">
              <a
                href="/contacto"
                className="inline-flex items-center justify-center border border-transparent bg-clip-padding font-mono text-xs uppercase tracking-[0.2em] whitespace-nowrap transition-all h-8 gap-1.5 px-2.5 bg-primary text-primary-foreground hover:opacity-85"
              >
                Contactar
              </a>
              <a
                href="https://github.com/dozelix"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center border border-primary font-mono text-xs uppercase tracking-[0.2em] whitespace-nowrap transition-all h-8 gap-1.5 px-2.5 text-primary bg-transparent hover:bg-primary/10"
              >
                GitHub
              </a>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
