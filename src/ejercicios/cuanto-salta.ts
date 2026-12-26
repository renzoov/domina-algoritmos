import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'saltos', plantilla: 'def saltos(patron, letras):\n    # Para cada letra de «letras», ¿cuánto avanza el patrón si esa es la última letra de la ventana?\n    return []\n' },
    javascript: { funcion: 'saltos', plantilla: 'function saltos(patron, letras) {\n  // Para cada letra de «letras», ¿cuánto avanza el patrón si esa es la última letra de la ventana?\n  return [];\n}\n' },
    typescript: { funcion: 'saltos', plantilla: 'function saltos(patron: string, letras: string): number[] {\n  // Para cada letra de «letras», ¿cuánto avanza el patrón si esa es la última letra de la ventana?\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Las del ejemplo", argumentos: ["PERRO", "PERO"], espera: [4, 3, 1, 5] },
    { nombre: "No está", argumentos: ["SOL", "X"], espera: [3] },
    { nombre: "Repetida", argumentos: ["BANANA", "BNA"], espera: [5, 1, 2] },
    { nombre: "De una letra", argumentos: ["A", "AB"], espera: [1, 1] },
  ],
  solucion: `function saltos(p, ls) { const m = p.length, s = {}; for (let i = 0; i < m - 1; i++) s[p[i]] = m - 1 - i; return [...ls].map((c) => s[c] ?? m); }`,
} satisfies Ejercicio;
