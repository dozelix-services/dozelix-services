/**
 * Clave del tema elegido en localStorage. El script inline de
 * `src/app/layout.tsx` lee esta misma clave antes del primer paint
 * (si cambia acá, hay que cambiarla también allá: va inline a propósito,
 * sin FOUC ni flash claro→oscuro). Sin clave guardada manda
 * `prefers-color-scheme`; el toggle guarda siempre la elección explícita.
 */
export const THEME_STORAGE_KEY = "dozelix:theme"
