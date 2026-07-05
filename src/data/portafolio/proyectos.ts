export type ProjectStatus = "LIVE" | "WIP" | "PAUSED" | "ARCHIVED";

export interface Project {
  id: string;
  name: string;
  desc: string;
  tags: string[];
  url: string;
  status: ProjectStatus;
}

export const projects: Project[] = [
  {
    id: "01",
    name: "Login-repo",
    desc: "Módulo de autenticación adaptable con servidor montado en Uvicorn, validaciones fuertes y diseño CSS intercambiable. Pieza reutilizable para arquitectura en capas.",
    tags: ["Python", "Uvicorn", "FastAPI", "CSS3"],
    url: "https://github.com/dozelix/login-repo",
    status: "ARCHIVED",
  },
  {
    id: "02",
    name: "edu-platform",
    desc: "Aplicación de gestión para servicios técnicos en computación. Frontend en React, base de datos MongoDB, empaquetada con Electron para uso de escritorio sin servidor backend tradicional. Proyecto en equipo (3 integrantes).",
    tags: ["React", "MongoDB", "Electron"],
    url: "https://github.com/dozelix/edu-platform",
    status: "WIP",
  },
  {
    id: "03",
    name: "eaSway",
    desc: "Instalador automatizado en Bash para el compositor de ventanas Sway en sistemas GNU/Linux basados en Debian. Gestiona dependencias, archivos de configuración y entorno base.",
    tags: ["Bash", "Linux", "Sway"],
    url: "https://github.com/dozelix/eaSway",
    status: "PAUSED",
  },
];
