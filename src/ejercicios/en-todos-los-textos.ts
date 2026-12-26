import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'comun', plantilla: 'def comun(textos):\n    # ¿Cuál es el trozo seguido más largo que está en todos los textos? Si empatan, el primero en orden alfabético\n    return "?"\n' },
    javascript: { funcion: 'comun', plantilla: 'function comun(textos) {\n  // ¿Cuál es el trozo seguido más largo que está en todos los textos? Si empatan, el primero en orden alfabético\n  return "?";\n}\n' },
    typescript: { funcion: 'comun', plantilla: 'function comun(textos: string[]): string {\n  // ¿Cuál es el trozo seguido más largo que está en todos los textos? Si empatan, el primero en orden alfabético\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Tres nombres", argumentos: [["caminante", "examinar", "lamina"]], espera: "amina" },
    { nombre: "Dos", argumentos: [["cartera", "ternera"]], espera: "era" },
    { nombre: "Nada en común", argumentos: [["sol", "mar"]], espera: "" },
    { nombre: "Uno dentro de otro", argumentos: [["solar", "sol", "girasol"]], espera: "sol" },
    { nombre: "Uno solo", argumentos: [["luz"]], espera: "luz" },
  ],
  solucion: `function comun(ts) { const p = ts[0]; let r = ''; for (let i = 0; i < p.length; i++) for (let j = i + 1; j <= p.length; j++) { const s = p.slice(i, j); if ((s.length > r.length || (s.length === r.length && s < r)) && ts.every((t) => t.includes(s))) r = s; } return r; }`,
} satisfies Ejercicio;
