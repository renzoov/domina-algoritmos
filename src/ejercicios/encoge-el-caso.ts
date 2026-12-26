import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'encoge', plantilla: 'def encoge(xs):\n    # Un programa falla cuando algún número está repetido. De izquierda a derecha, quita cada número si sin él sigue fallando.\n    return []\n' },
    javascript: { funcion: 'encoge', plantilla: 'function encoge(xs) {\n  // Un programa falla cuando algún número está repetido. De izquierda a derecha, quita cada número si sin él sigue fallando.\n  return [];\n}\n' },
    typescript: { funcion: 'encoge', plantilla: 'function encoge(xs: number[]): number[] {\n  // Un programa falla cuando algún número está repetido. De izquierda a derecha, quita cada número si sin él sigue fallando.\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "queda la pareja", argumentos: [[4,7,1,7,9]], espera: [7,7] },
    { nombre: "dos parejas, sobrevive la última", argumentos: [[2,2,5,5]], espera: [5,5] },
    { nombre: "tres iguales", argumentos: [[3,3,3]], espera: [3,3] },
    { nombre: "ya es mínimo", argumentos: [[8,8]], espera: [8,8] },
  ],
  solucion: `function encoge(xs) { let a = [...xs]; for (let i = 0; i < a.length;) { const b = a.filter((_, j) => j !== i); if (new Set(b).size < b.length) a = b; else i++; } return a; }`,
} satisfies Ejercicio;
