import type { Proyecto } from "@/types/portfolio"

export const proyectos: Proyecto[] = [
  {
    title: "Huachi Sport",
    slug: "huachi-sport",
    status: "ACTIVE",
    category: "web",
    description:
      "Sistema web de gestión deportiva para la rama de hockey del Club Deportivo Huachipato: acceso por roles, asistencia por serie, evaluación técnica de jugadores, informes para apoderados y avisos por correo.",
    problem:
      "La rama de hockey no tenía una plataforma única para registrar asistencia por serie, evaluar técnicamente a los jugadores e informar a apoderados y al club, resguardando datos de menores.",
    context:
      "Proyecto Integrado TIHI43 (INACAP), en equipo de dos integrantes. MVP desplegado con datos ficticios de siembra, cumpliendo la Ley 21.719 de protección de datos.",
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4", "NestJS", "Fastify", "PostgreSQL", "Prisma", "Turborepo"],
    role: "Desarrollo full-stack (cliente Next.js y API NestJS)",
    result:
      "MVP en producción con roles titular/asistente/administrador, asistencia idempotente por serie, auditoría de acciones y avisos por correo a apoderados.",
    featured: true,
    order: 1,
  },
  {
    title: "Flotador",
    slug: "flotador",
    status: "ACTIVE",
    category: "iot",
    description:
      "Monitor IoT de nivel de estanque: ESP32 con doble flotador magnético y app Android que reporta LLENO, MEDIO, SECO o FALLA en tiempo real, con historial incluso sin conexión.",
    problem:
      "Un estanque puede rebalsar o quedarse seco sin aviso oportuno; se necesitaba conocer el nivel en tiempo real y conservar el historial ante cortes de Wi-Fi o internet.",
    context:
      "Proyecto IoT (TI3042) de la empresa: firmware del ESP32, cableado de sensores y app Android desarrollados de punta a punta.",
    stack: ["ESP32 (PlatformIO)", "Kotlin", "Jetpack Compose", "Room/SQLite", "Cloud Firestore", "HMAC-SHA256"],
    role: "Firmware, hardware y app Android",
    result:
      "Sistema funcionando de punta a punta: telemetría JSON cada 1 s firmada con HMAC-SHA256, búfer local sin conexión (LittleFS/Room), comandos remotos con acuse ACK/ERR y reglas Firestore verificadas con tests automatizados.",
    // Sin githubUrl por ahora: el repo se transfiere a la org dozelix-services
    // después de su evaluación (TI3042). Al transferir, agregar:
    // githubUrl: "https://github.com/dozelix-services/flotador",
    featured: true,
    order: 2,
  },
  {
    title: "Dozelix services",
    slug: "dozelix-services",
    status: "ACTIVE",
    category: "web",
    description:
      "Tienda de servicios construida con Next.js 16, React 19, TypeScript y Tailwind CSS.",
    problem:
      "La empresa necesitaba una presencia web profesional que mostrara sus servicios de desarrollo de forma clara y atractiva para PyMEs en Chile.",
    context:
      "Canal de venta de Dozelix services: catálogo de servicios con cotización y agendamiento integrados, con diseño cuidado en móvil y escritorio.",
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Vercel"],
    role: "Diseño y desarrollo full-stack",
    result:
      "Sitio en producción con SEO optimizado, puntuación 92+ en Lighthouse, y sistema de consentimiento de analytics.",
    githubUrl: "https://github.com/dozelix-services/dozelix-services",
    featured: true,
    order: 3,
  },
]
