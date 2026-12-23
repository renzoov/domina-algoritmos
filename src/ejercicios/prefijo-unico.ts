import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'abrevia', plantilla: 'def abrevia(palabras):\n    # Para cada palabra, el prefijo más corto que la distingue de todas las demás. Ninguna es prefijo de otra, y no hay repetidas\n    return []\n' },
    javascript: { funcion: 'abrevia', plantilla: 'function abrevia(palabras) {\n  // Para cada palabra, el prefijo más corto que la distingue de todas las demás. Ninguna es prefijo de otra, y no hay repetidas\n  return [];\n}\n' },
    typescript: { funcion: 'abrevia', plantilla: 'function abrevia(palabras: string[]): string[] {\n  // Para cada palabra, el prefijo más corto que la distingue de todas las demás. Ninguna es prefijo de otra, y no hay repetidas\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres", argumentos: [["casa", "cama", "sol"]], espera: ["cas", "cam", "s"] },
    { nombre: "Hasta la última letra", argumentos: [["paso", "pasa"]], espera: ["paso", "pasa"] },
    { nombre: "Sola", argumentos: [["zebra"]], espera: ["z"] },
    { nombre: "Todas distintas", argumentos: [["uno", "dos", "tres"]], espera: ["u", "d", "t"] },
  ],
  solucion: `function abrevia(ps) { return ps.map((p) => { for (let i = 1; i <= p.length; i++) if (ps.filter((x) => x.startsWith(p.slice(0, i))).length === 1) return p.slice(0, i); return p; }); }`,
} satisfies Ejercicio;
