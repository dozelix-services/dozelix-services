export interface ContactItem {
  label: string;
  url: string;
  icon: string;
}

export interface AboutDetail {
  label: string;
  value: string;
}

export const contact: ContactItem[] = [
  { label: "GitHub", url: "https://github.com/dozelix", icon: "{ }" },
  { label: "Email", url: "mailto:wsamuelixyw@gmail.com", icon: "@" },
];

export const aboutDetails: AboutDetail[] = [
  { label: "Institución", value: "INACAP — Sede San Pedro de La Paz" },
  { label: "Carrera", value: "Analista Programador" },
  { label: "Egreso", value: "2027" },
  { label: "Enfoque", value: "Frontend / Python / APIs" },
  { label: "Interés", value: "Ciberseguridad Ofensiva" },
  { label: "Certificación", value: "Desarrollo de Aplicaciones Iniciales (INACAP)" },
];
