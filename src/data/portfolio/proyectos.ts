type ProyectoStatus = "ACTIVE" | "ARCHIVED" | "WIP" | "PAUSED"

interface Proyecto {
  title: string
  status: ProyectoStatus
  description: string
  tags: string[]
  link: string
}

export const proyectos: Proyecto[] = [
  {
    title: "easml-framework",
    status: "ACTIVE",
    description:
      "Framework educativo de emulacion de malware con interfaz visual interactiva (TUI) en Textual/Python. Integra la Tridada CIA y mitigaciones bajo los 18 Controles CIS.",
    tags: ["Python", "Textual", "TUI", "MIT"],
    link: "https://github.com/dozelix/easml-framework",
  },
  {
    title: "ame",
    status: "ACTIVE",
    description:
      "Aplicacion web de escritorio con Electron y React. Interfaz moderna para gestion de tareas y automatizacion de flujos de trabajo.",
    tags: ["JavaScript", "Electron", "React"],
    link: "https://github.com/dozelix/ame",
  },
  {
    title: "edu-platform",
    status: "ACTIVE",
    description:
      "Plataforma educativa con frontend en JavaScript y despliegue en GitHub Pages. Diseño responsive para contenido academico interactivo.",
    tags: ["JavaScript", "HTML/CSS", "GitHub Pages"],
    link: "https://github.com/dozelix/edu-platform",
  },
  {
    title: "prototipo",
    status: "ACTIVE",
    description:
      "Prototipo visual de interfaz con diseno responsivo y animaciones. Desplegado en GitHub Pages para presentaciones y validacion de concepto.",
    tags: ["CSS", "JavaScript", "GitHub Pages"],
    link: "https://github.com/dozelix/prototipo",
  },
  {
    title: "rice",
    status: "ACTIVE",
    description:
      "Gestor de temas para entornos Sway/Wayland en Nix. Configuracion declarativa del entorno de escritorio con soporte para multiple distribuciones.",
    tags: ["Nix", "Sway", "Wayland"],
    link: "https://github.com/dozelix/rice",
  },
  {
    title: "notion-cloudflare-worker",
    status: "ACTIVE",
    description:
      "Worker de Cloudflare que integra Notion con servicios externos. Automatiza la lectura y sincronizacion de datos entre Notion y APIs de terceros.",
    tags: ["JavaScript", "Cloudflare Workers", "Notion API"],
    link: "https://github.com/dozelix/notion-cloudflare-worker",
  },
  {
    title: "diavel-services",
    status: "ACTIVE",
    description:
      "Portafolio profesional con Next.js 16, React 19, TypeScript y Tailwind CSS. Diseno con tonos tierra calidos, animaciones y experiencia de usuario pulida.",
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    link: "https://github.com/dozelix/diavel-services",
  },
]