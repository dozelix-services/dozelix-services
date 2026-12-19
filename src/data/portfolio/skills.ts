import type { Skills } from "@/types/portfolio"

// Categorías separadas por tipo real (decisión del negocio, 2026-12-12).
// Sin sección de Lenguajes: se muestran las herramientas y frameworks
// construidos sobre Python, JavaScript y TypeScript — eso es lo que
// uso para entregar cada proyecto, no una lista de lenguajes sueltos.
export const skills: Skills = {
  frameworks: [
    { name: "Next.js", level: "avanzado" },
    { name: "React", level: "avanzado" },
    { name: "Vite", level: "intermedio" },
    { name: "NestJS", level: "intermedio" },
    { name: "Django", level: "intermedio" },
    { name: "Prisma", level: "intermedio" },
    { name: "Tailwind CSS", level: "avanzado" },
    { name: "shadcn/ui", level: "intermedio" },
  ],
  tools: [
    { name: "GitHub", level: "avanzado" },
    { name: "GitLab", level: "intermedio" },
    { name: "Vercel", level: "avanzado" },
    { name: "Cloudflare Workers", level: "intermedio" },
  ],
  databases: [
    { name: "MongoDB", level: "intermedio" },
    { name: "PostgreSQL", level: "intermedio" },
    { name: "MySQL/Maria DB", level: "intermedio" },
    { name: "Oracle", level: "intermedio" },
    { name: "SQL Server", level: "intermedio" },
  ],
}
