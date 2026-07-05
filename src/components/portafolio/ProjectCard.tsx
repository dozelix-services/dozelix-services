import type { Project } from "@/data/portafolio/proyectos";

interface ProjectCardProps {
  project: Project;
}

const statusColors: Record<string, string> = {
  LIVE: "text-primary border-primary",
  WIP: "text-secondary border-secondary",
  PAUSED: "text-destructive border-destructive",
  ARCHIVED: "text-muted-foreground border-border",
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      className="group block border border-border bg-card p-7 md:p-8 no-underline transition-all duration-200 hover:border-primary hover:translate-x-1 hover:bg-[rgba(0,255,65,0.03)]"
    >
      <div className="flex justify-between items-start mb-3">
        <span className="font-mono text-xs text-muted-foreground">{project.id}</span>
        <span
          className={`font-mono text-[10px] tracking-[0.2em] px-2 py-[2px] rounded-sm border ${statusColors[project.status]}`}
        >
          {project.status}
        </span>
      </div>
      <h3 className="font-mono text-lg text-foreground font-semibold mb-3 transition-colors group-hover:text-primary">
        {project.name}
      </h3>
      <p className="font-mono text-sm text-muted-foreground leading-relaxed mb-5">
        {project.desc}
      </p>
      <div className="flex gap-2 flex-wrap">
        {project.tags.map((t) => (
          <span key={t} className="font-mono text-[10px] text-secondary tracking-[0.1em]">
            #{t}
          </span>
        ))}
      </div>
      <span
        className="absolute right-6 bottom-6 font-mono text-xl text-primary opacity-0 transition-opacity group-hover:opacity-100"
        aria-hidden="true"
      >
        →
      </span>
    </a>
  );
}
