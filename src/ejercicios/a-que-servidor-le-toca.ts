import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'servidores', plantilla: 'def servidores(puntos, claves):\n    # Un círculo con sitios numerados. «puntos» dice en qué sitio está cada servidor, ordenados por sitio. A cada clave le toca el primer servidor en su sitio o más adelante; si no hay ninguno, da la vuelta y le toca el primero\n    return None\n' },
    javascript: { funcion: 'servidores', plantilla: 'function servidores(puntos, claves) {\n  // Un círculo con sitios numerados. «puntos» dice en qué sitio está cada servidor, ordenados por sitio. A cada clave le toca el primer servidor en su sitio o más adelante; si no hay ninguno, da la vuelta y le toca el primero\n  return null;\n}\n' },
    typescript: { funcion: 'servidores', plantilla: 'function servidores(puntos: [number, string][], claves: number[]): string[] {\n  // Un círculo con sitios numerados. «puntos» dice en qué sitio está cada servidor, ordenados por sitio. A cada clave le toca el primer servidor en su sitio o más adelante; si no hay ninguno, da la vuelta y le toca el primero\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "En medio", argumentos: [[[10, "A"], [40, "B"], [70, "C"]], [25, 60]], espera: ["B", "C"] },
    { nombre: "Da la vuelta", argumentos: [[[10, "A"], [40, "B"], [70, "C"]], [90]], espera: ["A"] },
    { nombre: "Justo encima", argumentos: [[[10, "A"], [40, "B"]], [10, 40, 41]], espera: ["A", "B", "A"] },
    { nombre: "Varios puntos por servidor", argumentos: [[[5, "A"], [20, "B"], [50, "A"], [80, "B"]], [6, 21, 81]], espera: ["B", "A", "A"] },
  ],
  solucion: `function servidores(ps, cs) { return cs.map((c) => (ps.find(([p]) => p >= c) ?? ps[0])[1]); }`,
} satisfies Ejercicio;
