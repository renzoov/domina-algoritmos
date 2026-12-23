import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'comun', plantilla: 'def comun(a, b):\n    # Las letras que comparten, en el mismo orden, aunque haya otras en medio. Devuelve la más larga. Hay una sola respuesta\n    return "?"\n' },
    javascript: { funcion: 'comun', plantilla: 'function comun(a, b) {\n  // Las letras que comparten, en el mismo orden, aunque haya otras en medio. Devuelve la más larga. Hay una sola respuesta\n  return "?";\n}\n' },
    typescript: { funcion: 'comun', plantilla: 'function comun(a: string, b: string): string {\n  // Las letras que comparten, en el mismo orden, aunque haya otras en medio. Devuelve la más larga. Hay una sola respuesta\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Las del dibujo", argumentos: ["GASTO", "GATOS"], espera: "GATO" },
    { nombre: "Con letras en medio", argumentos: ["CAMINO", "CHINO"], espera: "CINO" },
    { nombre: "Nada en común", argumentos: ["SOL", "MAR"], espera: "" },
    { nombre: "Iguales", argumentos: ["LUNA", "LUNA"], espera: "LUNA" },
  ],
  solucion: `function comun(a, b) { const t = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill('')); for (let f = 1; f <= a.length; f++) for (let c = 1; c <= b.length; c++) t[f][c] = a[f - 1] === b[c - 1] ? t[f - 1][c - 1] + a[f - 1] : t[f - 1][c].length > t[f][c - 1].length ? t[f - 1][c] : t[f][c - 1]; return t[a.length][b.length]; }`,
} satisfies Ejercicio;
