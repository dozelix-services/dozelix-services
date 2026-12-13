// Shim de descubrimiento: la configuración real vive en infra/vitest.config.ts
// (Vitest solo busca el config en la raíz del proyecto).
export { default } from "./infra/vitest.config"
