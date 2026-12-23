import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'primero_unico', plantilla: 'def primero_unico(texto):\n    # Devuelve la posición del primer carácter que aparece una sola vez, o -1 si no hay\n    return -1\n' },
    javascript: { funcion: 'primeroUnico', plantilla: 'function primeroUnico(texto) {\n  // Devuelve la posición del primer carácter que aparece una sola vez, o -1 si no hay\n  return -1;\n}\n' },
    typescript: { funcion: 'primeroUnico', plantilla: 'function primeroUnico(texto: string): number {\n  // Devuelve la posición del primer carácter que aparece una sola vez, o -1 si no hay\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "La segunda letra", argumentos: ["casaca"], espera: 2 },
    { nombre: "Todas repetidas", argumentos: ["aabb"], espera: -1 },
    { nombre: "El último", argumentos: ["aabbc"], espera: 4 },
    { nombre: "Una letra", argumentos: ["z"], espera: 0 },
    { nombre: "Vacío", argumentos: [""], espera: -1 },
  ],
  solucion: `function primeroUnico(t) { const m = new Map(); for (const c of t) m.set(c, (m.get(c) ?? 0) + 1); for (let i = 0; i < t.length; i++) if (m.get(t[i]) === 1) return i; return -1; }`,
} satisfies Ejercicio;
