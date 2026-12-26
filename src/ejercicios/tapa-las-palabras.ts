import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'censura', plantilla: 'def censura(texto, prohibidas):\n    # Cambia por * cada letra que forme parte de alguna palabra prohibida, aunque dos se pisen\n    return "?"\n' },
    javascript: { funcion: 'censura', plantilla: 'function censura(texto, prohibidas) {\n  // Cambia por * cada letra que forme parte de alguna palabra prohibida, aunque dos se pisen\n  return "?";\n}\n' },
    typescript: { funcion: 'censura', plantilla: 'function censura(texto: string, prohibidas: string[]): string {\n  // Cambia por * cada letra que forme parte de alguna palabra prohibida, aunque dos se pisen\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Una palabra", argumentos: ["un tonto listo", ["tonto"]], espera: "un ***** listo" },
    { nombre: "Se pisan", argumentos: ["celar", ["cel", "lar"]], espera: "*****" },
    { nombre: "Una dentro de otra", argumentos: ["solar", ["sol", "o"]], espera: "***ar" },
    { nombre: "Ninguna", argumentos: ["hola", ["mar"]], espera: "hola" },
    { nombre: "Dos veces", argumentos: ["ana y ana", ["ana"]], espera: "*** y ***" },
  ],
  solucion: `function censura(t, ps) { const m = [...t].map(() => false); for (const p of ps) for (let i = 0; i + p.length <= t.length; i++) if (t.startsWith(p, i)) for (let j = 0; j < p.length; j++) m[i + j] = true; return [...t].map((c, i) => (m[i] ? '*' : c)).join(''); }`,
} satisfies Ejercicio;
