export type ProyectoStatus = "ACTIVE" | "ARCHIVED" | "WIP" | "PAUSED"

export type ProyectoCategory = "web" | "iot" | "cli" | "infra" | "servicios"

export interface Proyecto {
  title: string
  slug: string
  status: ProyectoStatus
  category: ProyectoCategory
  description: string
  problem: string
  context: string
  stack: string[]
  role: string
  result: string
  demoUrl?: string
  imageUrl?: string
  /** Solo repos públicos: un privado daría 404 a las visitas. */
  githubUrl?: string
  featured: boolean
  order: number
}

export interface SkillItem {
  name: string
  level: "avanzado" | "intermedio" | "basico"
}

export interface Skills {
  frameworks: SkillItem[]
  tools: SkillItem[]
  databases: SkillItem[]
}
