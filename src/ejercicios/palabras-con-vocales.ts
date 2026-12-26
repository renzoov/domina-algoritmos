import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'con_vocales', plantilla: 'def con_vocales(palabras, preguntas):\n    # Cada pregunta es [desde, hasta], con los dos dentro. ¿Cuántas palabras de ese tramo empiezan y acaban en vocal? Todo en minúsculas y sin tildes\n    return None\n' },
    javascript: { funcion: 'conVocales', plantilla: 'function conVocales(palabras, preguntas) {\n  // Cada pregunta es [desde, hasta], con los dos dentro. ¿Cuántas palabras de ese tramo empiezan y acaban en vocal? Todo en minúsculas y sin tildes\n  return null;\n}\n' },
    typescript: { funcion: 'conVocales', plantilla: 'function conVocales(palabras: string[], preguntas: [number, number][]): number[] {\n  // Cada pregunta es [desde, hasta], con los dos dentro. ¿Cuántas palabras de ese tramo empiezan y acaban en vocal? Todo en minúsculas y sin tildes\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres preguntas", argumentos: [["agua", "sol", "uno", "mar", "isla"], [[0, 2], [1, 3], [0, 4]]], espera: [2, 1, 3] },
    { nombre: "Una letra", argumentos: [["a", "y"], [[0, 0], [1, 1]]], espera: [1, 0] },
    { nombre: "Sin preguntas", argumentos: [["ala"], []], espera: [] },
    { nombre: "Ninguna", argumentos: [["sol", "mar"], [[0, 1]]], espera: [0] },
  ],
  solucion: `function conVocales(ps, qs) { const v = (c) => 'aeiou'.includes(c), p = [0]; for (const w of ps) p.push(p[p.length - 1] + (v(w[0]) && v(w[w.length - 1]) ? 1 : 0)); return qs.map(([a, b]) => p[b + 1] - p[a]); }`,
} satisfies Ejercicio;
