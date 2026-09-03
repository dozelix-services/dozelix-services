import type { Proyecto } from "@/types/portfolio"

export const proyectos: Proyecto[] = [
  {
    title: "dozelix Services",
    slug: "dozelix-services",
    status: "ACTIVE",
    category: "web",
    description:
      "Portafolio profesional construido con Next.js 16, React 19, TypeScript y Tailwind CSS.",
    problem:
      "Necesitaba una presencia web profesional que mostrara mis servicios de desarrollo de forma clara y atractiva para PyMEs en Chile.",
    context:
      "Proyecto personal para establecer mi marca como desarrollador freelance. Incluye diseño con tonos tierra, animaciones suaves y experiencia de usuario pulida.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    role: "Diseñador y desarrollador full-stack",
    result:
      "Sitio en producción con SEO optimizado, puntuación 92+ en Lighthouse, y sistema de consentimiento de analytics.",
    githubUrl: "https://github.com/dozelix/dozelix-services",
    featured: true,
    order: 1,
  },
  {
    title: "Notion Cloudflare Worker",
    slug: "notion-cloudflare-worker",
    status: "ACTIVE",
    category: "infra",
    description:
      "Worker de Cloudflare que integra Notion con servicios externos vía API.",
    problem:
      "Necesitaba sincronizar datos de Notion con otras aplicaciones de forma automática y sin servidores dedicados.",
    context:
      "Solución serverless para automatizar la lectura y escritura de datos entre Notion y APIs de terceros, ejecutándose en el borde de Cloudflare.",
    stack: ["JavaScript", "Cloudflare Workers", "Notion API"],
    role: "Arquitecto y desarrollador",
    result:
      "Worker en producción procesando sincronizaciones automáticas con latencia <50ms por invocación.",
    githubUrl: "https://github.com/dozelix/notion-cloudflare-worker",
    featured: true,
    order: 2,
  },
  {
    title: "EASML Framework",
    slug: "easml-framework",
    status: "ACTIVE",
    category: "cli",
    description:
      "Framework educativo de emulación de malware con interfaz visual interactiva (GUI) en Python.",
    problem:
      "Faltaba una herramienta práctica para enseñar ciberseguridad de forma interactiva, simulando amenazas reales en un entorno controlado.",
    context:
      "Proyecto educativo que integra la Tríada CIA y mitigaciones bajo los 18 Controles CIS. Permite a estudiantes experimentar con vectores de ataque sin riesgo.",
    stack: ["Python", "Textual", "TUI"],
    role: "Creador y mantenedor principal",
    result:
      "Framework open-source con licencia MIT, utilizado en contextos educativos para formación en ciberseguridad.",
    githubUrl: "https://github.com/dozelix/easml-framework",
    featured: true,
    order: 3,
  },
  {
    title: "MailCLI",
    slug: "mailcli",
    status: "ACTIVE",
    category: "cli",
    description:
      "Cliente de correo y mensajería por terminal para integraciones con IA y automatizaciones.",
    problem:
      "Los clientes de correo tradicionales no se integran bien con flujos de trabajo automatizados y herramientas de IA.",
    context:
      "Herramienta CLI diseñada para desarrolladores que necesitan gestionar correo electrónico desde la terminal, con soporte para integraciones y scripts.",
    stack: ["Python", "CLI", "Textual"],
    role: "Diseñador y desarrollador",
    result:
      "CLI funcional para envío y recepción de correos, con interfaz TUI para gestión interactiva.",
    githubUrl: "https://github.com/dozelix/mailcli",
    featured: false,
    order: 4,
  },
]
