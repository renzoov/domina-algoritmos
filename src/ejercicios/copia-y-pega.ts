import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'descomprime', plantilla: 'def descomprime(piezas):\n    # Cada pieza es una letra, o [atras, largo]: vuelve atrás tantas letras y copia tantas. La copia puede pisarse a sí misma\n    return "?"\n' },
    javascript: { funcion: 'descomprime', plantilla: 'function descomprime(piezas) {\n  // Cada pieza es una letra, o [atras, largo]: vuelve atrás tantas letras y copia tantas. La copia puede pisarse a sí misma\n  return "?";\n}\n' },
    typescript: { funcion: 'descomprime', plantilla: 'function descomprime(piezas: (string | [number, number])[]): string {\n  // Cada pieza es una letra, o [atras, largo]: vuelve atrás tantas letras y copia tantas. La copia puede pisarse a sí misma\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Una copia", argumentos: [["s", "o", "l", [3, 3]]], espera: "solsol" },
    { nombre: "Se pisa", argumentos: [["a", [1, 5]]], espera: "aaaaaa" },
    { nombre: "Se pisa de dos en dos", argumentos: [["n", "a", [2, 4], "!"]], espera: "nanana!" },
    { nombre: "Sin copias", argumentos: [["m", "a", "r"]], espera: "mar" },
    { nombre: "Dos copias", argumentos: [["a", "b", "c", [3, 3], "d", [4, 2]]], espera: "abcabcdab" },
  ],
  solucion: `function descomprime(ps) { const r = []; for (const p of ps) { if (typeof p === 'string') r.push(p); else for (let k = 0; k < p[1]; k++) r.push(r[r.length - p[0]]); } return r.join(''); }`,
} satisfies Ejercicio;
