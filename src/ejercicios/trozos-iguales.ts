import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'iguales', plantilla: 'def iguales(texto, preguntas):\n    # Cada pregunta es [a, b, largo]: ¿son iguales los trozos de ese largo que empiezan en a y en b?\n    return []\n' },
    javascript: { funcion: 'iguales', plantilla: 'function iguales(texto, preguntas) {\n  // Cada pregunta es [a, b, largo]: ¿son iguales los trozos de ese largo que empiezan en a y en b?\n  return [];\n}\n' },
    typescript: { funcion: 'iguales', plantilla: 'function iguales(texto: string, preguntas: number[][]): boolean[] {\n  // Cada pregunta es [a, b, largo]: ¿son iguales los trozos de ese largo que empiezan en a y en b?\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Una sí y una no", argumentos: ["banana", [[1, 3, 3], [0, 1, 3]]], espera: [true, false] },
    { nombre: "El mismo sitio", argumentos: ["sol", [[1, 1, 2]]], espera: [true] },
    { nombre: "Sin preguntas", argumentos: ["sol", []], espera: [] },
    { nombre: "Fallan al final", argumentos: ["abcabd", [[0, 3, 2], [0, 3, 3]]], espera: [true, false] },
  ],
  solucion: `function iguales(t, ps) { return ps.map(([a, b, l]) => t.slice(a, a + l) === t.slice(b, b + l)); }`,
} satisfies Ejercicio;
