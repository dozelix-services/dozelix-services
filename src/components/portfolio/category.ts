import type { ProyectoCategory } from "@/types/portfolio"
import { Globe, Server, Terminal, Wrench } from "lucide-react"

export const CATEGORY_ICONS: Record<ProyectoCategory, typeof Globe> = {
  web: Globe,
  cli: Terminal,
  infra: Server,
  servicios: Wrench,
}
