import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'sube', plantilla: 'def sube(datos):\n    # Es un montículo de mínimos, salvo quizá el último, que acaba de entrar. Súbelo hasta su sitio y devuelve el arreglo\n    return datos\n' },
    javascript: { funcion: 'sube', plantilla: 'function sube(datos) {\n  // Es un montículo de mínimos, salvo quizá el último, que acaba de entrar. Súbelo hasta su sitio y devuelve el arreglo\n  return datos;\n}\n' },
    typescript: { funcion: 'sube', plantilla: 'function sube(datos: number[]): number[] {\n  // Es un montículo de mínimos, salvo quizá el último, que acaba de entrar. Súbelo hasta su sitio y devuelve el arreglo\n  return datos;\n}\n' },
  },
  pruebas: [
    { nombre: "Hasta la raíz", argumentos: [[2, 4, 3, 9, 5, 1]], espera: [1, 4, 2, 9, 5, 3] },
    { nombre: "Un nivel", argumentos: [[1, 6, 2, 9, 4]], espera: [1, 4, 2, 9, 6] },
    { nombre: "Ya está bien", argumentos: [[1, 4, 2, 9]], espera: [1, 4, 2, 9] },
    { nombre: "Igual que su padre", argumentos: [[3, 3]], espera: [3, 3] },
    { nombre: "Uno solo", argumentos: [[7]], espera: [7] },
  ],
  solucion: `function sube(d) { let i = d.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (d[p] <= d[i]) break; [d[i], d[p]] = [d[p], d[i]]; i = p; } return d; }`,
} satisfies Ejercicio;
