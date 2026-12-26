import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'codigos', plantilla: 'def codigos(largos):\n    # Ordena por largo y, si empatan, por letra. El primer código es todo ceros; cada uno, el anterior más uno, y con ceros detrás si es más largo.\n    return []\n' },
    javascript: { funcion: 'codigos', plantilla: 'function codigos(largos) {\n  // Ordena por largo y, si empatan, por letra. El primer código es todo ceros; cada uno, el anterior más uno, y con ceros detrás si es más largo.\n  return [];\n}\n' },
    typescript: { funcion: 'codigos', plantilla: 'function codigos(largos: [string, number][]): [string, string][] {\n  // Ordena por largo y, si empatan, por letra. El primer código es todo ceros; cada uno, el anterior más uno, y con ceros detrás si es más largo.\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "abracadabra", argumentos: [[["a",1],["b",3],["c",3],["d",3],["r",3]]], espera: [["a","0"],["b","100"],["c","101"],["d","110"],["r","111"]] },
    { nombre: "desordenados", argumentos: [[["z",2],["m",1],["b",2]]], espera: [["m","0"],["b","10"],["z","11"]] },
    { nombre: "una sola", argumentos: [[["x",1]]], espera: [["x","0"]] },
    { nombre: "tres largos", argumentos: [[["a",2],["b",2],["c",2],["d",3],["e",3]]], espera: [["a","00"],["b","01"],["c","10"],["d","110"],["e","111"]] },
  ],
  solucion: `function codigos(largos) { let c = 0, antes = 0; return [...largos].sort((x, y) => x[1] - y[1] || (x[0] < y[0] ? -1 : 1)).map(([l, n]) => { c *= 2 ** (n - antes); antes = n; return [l, (c++).toString(2).padStart(n, '0')]; }); }`,
} satisfies Ejercicio;
