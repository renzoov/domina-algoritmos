import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'lee', plantilla: 'def lee(codigos, bits):\n    # codigos dice los bits de cada letra, y ninguno es el principio de otro. ¿Qué texto es?\n    return "?"\n' },
    javascript: { funcion: 'lee', plantilla: 'function lee(codigos, bits) {\n  // codigos dice los bits de cada letra, y ninguno es el principio de otro. ¿Qué texto es?\n  return "?";\n}\n' },
    typescript: { funcion: 'lee', plantilla: 'function lee(codigos: Record<string, string>, bits: string): string {\n  // codigos dice los bits de cada letra, y ninguno es el principio de otro. ¿Qué texto es?\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "banana", argumentos: [{"a": "0", "n": "10", "b": "11"}, "110100100"], espera: "banana" },
    { nombre: "Mismo largo", argumentos: [{"s": "00", "o": "01", "l": "10"}, "000110"], espera: "sol" },
    { nombre: "Nada", argumentos: [{"a": "0"}, ""], espera: "" },
    { nombre: "Una sola letra", argumentos: [{"a": "0"}, "000"], espera: "aaa" },
    { nombre: "Códigos largos", argumentos: [{"e": "0", "t": "10", "x": "110", "z": "111"}, "10011010"], espera: "text" },
  ],
  solucion: `function lee(cs, bits) { const m = Object.fromEntries(Object.entries(cs).map(([l, c]) => [c, l])); let r = '', w = ''; for (const b of bits) { w += b; if (m[w]) { r += m[w]; w = ''; } } return r; }`,
} satisfies Ejercicio;
