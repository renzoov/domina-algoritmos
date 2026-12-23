import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'comprime', plantilla: 'def comprime(padres, x):\n    # Busca la raíz de x y cuelga directamente de ella a todos los del camino. Devuelve la lista de padres\n    return padres\n' },
    javascript: { funcion: 'comprime', plantilla: 'function comprime(padres, x) {\n  // Busca la raíz de x y cuelga directamente de ella a todos los del camino. Devuelve la lista de padres\n  return padres;\n}\n' },
    typescript: { funcion: 'comprime', plantilla: 'function comprime(padres: number[], x: number): number[] {\n  // Busca la raíz de x y cuelga directamente de ella a todos los del camino. Devuelve la lista de padres\n  return padres;\n}\n' },
  },
  pruebas: [
    { nombre: "Una fila", argumentos: [[0, 0, 1, 2, 3], 4], espera: [0, 0, 0, 0, 0] },
    { nombre: "Solo su camino", argumentos: [[0, 0, 1, 2, 2, 4], 3], espera: [0, 0, 0, 0, 2, 4] },
    { nombre: "Es la raíz", argumentos: [[0, 0, 1], 0], espera: [0, 0, 1] },
    { nombre: "Ya cuelga de ella", argumentos: [[0, 0, 0], 2], espera: [0, 0, 0] },
  ],
  solucion: `function comprime(p, x) { const q = [...p]; let r = x; while (q[r] !== r) r = q[r]; while (q[x] !== r && x !== r) { const s = q[x]; q[x] = r; x = s; } return q; }`,
} satisfies Ejercicio;
