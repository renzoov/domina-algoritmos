import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'es_trenza', plantilla: 'def es_trenza(a, b, c):\n    # ¿Se puede formar c mezclando a y b, sin cambiar el orden de las letras de cada uno y usándolas todas?\n    return None\n' },
    javascript: { funcion: 'esTrenza', plantilla: 'function esTrenza(a, b, c) {\n  // ¿Se puede formar c mezclando a y b, sin cambiar el orden de las letras de cada uno y usándolas todas?\n  return null;\n}\n' },
    typescript: { funcion: 'esTrenza', plantilla: 'function esTrenza(a: string, b: string, c: string): boolean {\n  // ¿Se puede formar c mezclando a y b, sin cambiar el orden de las letras de cada uno y usándolas todas?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Sí", argumentos: ["sol", "mar", "smoalr"], espera: true },
    { nombre: "Hay que elegir bien", argumentos: ["aab", "aac", "aaaabc"], espera: true },
    { nombre: "Orden roto", argumentos: ["sol", "mar", "lomars"], espera: false },
    { nombre: "Sobra una", argumentos: ["a", "b", "abc"], espera: false },
    { nombre: "Vacíos", argumentos: ["", "", ""], espera: true },
  ],
  solucion: `function esTrenza(a, b, c) { if (a.length + b.length !== c.length) return false; const t = Array.from({ length: a.length + 1 }, () => []); for (let i = 0; i <= a.length; i++) for (let j = 0; j <= b.length; j++) t[i][j] = i + j === 0 || (i > 0 && t[i - 1][j] && a[i - 1] === c[i + j - 1]) || (j > 0 && t[i][j - 1] && b[j - 1] === c[i + j - 1]); return t[a.length][b.length]; }`,
} satisfies Ejercicio;
