import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'recorta', plantilla: 'def recorta(antes, ahora):\n    # Antes de comparar dos versiones, quita las líneas iguales del principio y, de lo que quede, las iguales del final. Devuelve los dos trozos del medio\n    return None\n' },
    javascript: { funcion: 'recorta', plantilla: 'function recorta(antes, ahora) {\n  // Antes de comparar dos versiones, quita las líneas iguales del principio y, de lo que quede, las iguales del final. Devuelve los dos trozos del medio\n  return null;\n}\n' },
    typescript: { funcion: 'recorta', plantilla: 'function recorta(antes: string[], ahora: string[]): [string[], string[]] {\n  // Antes de comparar dos versiones, quita las líneas iguales del principio y, de lo que quede, las iguales del final. Devuelve los dos trozos del medio\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Un cambio en medio", argumentos: [["a", "b", "c", "d"], ["a", "x", "c", "d"]], espera: [["b"], ["x"]] },
    { nombre: "Solo se añade", argumentos: [["a", "b"], ["a", "n", "b"]], espera: [[], ["n"]] },
    { nombre: "Iguales", argumentos: [["a", "b"], ["a", "b"]], espera: [[], []] },
    { nombre: "Repetidas", argumentos: [["a", "a"], ["a", "a", "a"]], espera: [[], ["a"]] },
  ],
  solucion: `function recorta(a, b) { let i = 0, x = a.length, y = b.length; while (i < x && i < y && a[i] === b[i]) i++; while (x > i && y > i && a[x - 1] === b[y - 1]) { x--; y--; } return [a.slice(i, x), b.slice(i, y)]; }`,
} satisfies Ejercicio;
