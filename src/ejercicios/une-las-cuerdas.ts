import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'costo_de_unir', plantilla: 'def costo_de_unir(largos):\n    # Unir dos cuerdas cuesta la suma de sus largos. ¿Cuál es el menor costo total para unirlas todas en una?\n    return 0\n' },
    javascript: { funcion: 'costoDeUnir', plantilla: 'function costoDeUnir(largos) {\n  // Unir dos cuerdas cuesta la suma de sus largos. ¿Cuál es el menor costo total para unirlas todas en una?\n  return 0;\n}\n' },
    typescript: { funcion: 'costoDeUnir', plantilla: 'function costoDeUnir(largos: number[]): number {\n  // Unir dos cuerdas cuesta la suma de sus largos. ¿Cuál es el menor costo total para unirlas todas en una?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro", argumentos: [[4, 3, 2, 6]], espera: 29 },
    { nombre: "Iguales", argumentos: [[1, 1, 1, 1]], espera: 8 },
    { nombre: "Dos", argumentos: [[5, 7]], espera: 12 },
    { nombre: "Una", argumentos: [[9]], espera: 0 },
    { nombre: "Ninguna", argumentos: [[]], espera: 0 },
  ],
  solucion: `function costoDeUnir(xs) { let c = 0; xs.sort((a, b) => a - b); while (xs.length > 1) { const s = xs.shift() + xs.shift(); c += s; let i = 0; while (i < xs.length && xs[i] < s) i++; xs.splice(i, 0, s); } return c; }`,
} satisfies Ejercicio;
