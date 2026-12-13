// Shim de descubrimiento: la configuración real vive en infra/eslint.config.js
// (ESLint solo busca el flat config en la raíz del proyecto).
export { default } from "./infra/eslint.config.js"
