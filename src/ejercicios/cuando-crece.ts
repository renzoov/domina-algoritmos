import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'casillas_al_final', plantilla: 'def casillas_al_final(casillas, llegan):\n    # Tras cada llegada, si los datos pasan de 0,75 por casilla, las casillas se duplican. Devuelve cuántas quedan\n    return casillas\n' },
    javascript: { funcion: 'casillasAlFinal', plantilla: 'function casillasAlFinal(casillas, llegan) {\n  // Tras cada llegada, si los datos pasan de 0,75 por casilla, las casillas se duplican. Devuelve cuántas quedan\n  return casillas;\n}\n' },
    typescript: { funcion: 'casillasAlFinal', plantilla: 'function casillasAlFinal(casillas: number, llegan: number): number {\n  // Tras cada llegada, si los datos pasan de 0,75 por casilla, las casillas se duplican. Devuelve cuántas quedan\n  return casillas;\n}\n' },
  },
  pruebas: [
    { nombre: "Justo en el límite", argumentos: [4, 3], espera: 4 },
    { nombre: "Uno más", argumentos: [4, 4], espera: 8 },
    { nombre: "Varias veces", argumentos: [4, 100], espera: 256 },
    { nombre: "Nadie llega", argumentos: [16, 0], espera: 16 },
    { nombre: "Una casilla", argumentos: [1, 1], espera: 2 },
  ],
  solucion: `function casillasAlFinal(m, n) { for (let i = 1; i <= n; i++) if (i * 4 > m * 3) m *= 2; return m; }`,
} satisfies Ejercicio;
