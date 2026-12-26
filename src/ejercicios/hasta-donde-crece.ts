import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'crece', plantilla: 'def crece(texto):\n    # Para cada letra, ¿cuántos pasos se puede crecer hacia los dos lados a la vez sin que deje de ser palíndromo?\n    return []\n' },
    javascript: { funcion: 'crece', plantilla: 'function crece(texto) {\n  // Para cada letra, ¿cuántos pasos se puede crecer hacia los dos lados a la vez sin que deje de ser palíndromo?\n  return [];\n}\n' },
    typescript: { funcion: 'crece', plantilla: 'function crece(texto: string): number[] {\n  // Para cada letra, ¿cuántos pasos se puede crecer hacia los dos lados a la vez sin que deje de ser palíndromo?\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Con uno grande", argumentos: ["bananas"], espera: [0, 0, 1, 2, 1, 0, 0] },
    { nombre: "Todas iguales", argumentos: ["aaaa"], espera: [0, 1, 1, 0] },
    { nombre: "Ninguno", argumentos: ["sol"], espera: [0, 0, 0] },
    { nombre: "Entero", argumentos: ["anilina"], espera: [0, 0, 0, 3, 0, 0, 0] },
  ],
  solucion: `function crece(t) { return [...t].map((_, i) => { let r = 0; while (i - r > 0 && i + r + 1 < t.length && t[i - r - 1] === t[i + r + 1]) r++; return r; }); }`,
} satisfies Ejercicio;
