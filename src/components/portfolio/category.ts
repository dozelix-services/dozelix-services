import type { ProyectoCategory } from "@/types/portfolio"
import { Globe, Server, Terminal, Waves, Wrench } from "lucide-react"

export const CATEGORY_ICONS: Record<ProyectoCategory, typeof Globe> = {
  web: Globe,
  iot: Waves,
  cli: Terminal,
  infra: Server,
  servicios: Wrench,
}
