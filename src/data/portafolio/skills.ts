export interface Skill {
  name: string;
  level: number;
}

export interface Database {
  type: "Relacional" | "No Relacional";
  name: string;
}

export const languages: Skill[] = [
  { name: "Python", level: 72 },
  { name: "SQL", level: 65 },
  { name: "HTML5 / CSS3", level: 70 },
  { name: "JavaScript", level: 48 },
  { name: "Bash / Shell", level: 55 },
];

export const tools: Skill[] = [
  { name: "Git & GitHub", level: 68 },
  { name: "Linux / Bash", level: 60 },
  { name: "APIs REST", level: 65 },
  { name: "FastAPI / Uvicorn", level: 55 },
  { name: "Docker", level: 60 },
  { name: "Testing (QA / Unit Testing)", level: 50 },
];

export const databases: Database[] = [
  { type: "Relacional", name: "MySQL" },
  { type: "Relacional", name: "SQL Server" },
  { type: "Relacional", name: "Oracle" },
  { type: "No Relacional", name: "MongoDB" },
];

export const learning: string[] = [
  "Ciberseguridad Defensiva",
  "Pentesting",
];
