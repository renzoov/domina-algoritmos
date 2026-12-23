import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mezcla_enlaces', plantilla: 'def mezcla_enlaces(valores, sig, a, b):\n    # sig[i] es la posición del siguiente nodo, o -1. Dos listas en orden empiezan en a y en b. Únelas cambiando solo sig, y devuelve sig\n    return sig\n' },
    javascript: { funcion: 'mezclaEnlaces', plantilla: 'function mezclaEnlaces(valores, sig, a, b) {\n  // sig[i] es la posición del siguiente nodo, o -1. Dos listas en orden empiezan en a y en b. Únelas cambiando solo sig, y devuelve sig\n  return sig;\n}\n' },
    typescript: { funcion: 'mezclaEnlaces', plantilla: 'function mezclaEnlaces(valores: number[], sig: number[], a: number, b: number): number[] {\n  // sig[i] es la posición del siguiente nodo, o -1. Dos listas en orden empiezan en a y en b. Únelas cambiando solo sig, y devuelve sig\n  return sig;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos y dos", argumentos: [[1, 4, 2, 3], [1, -1, 3, -1], 0, 2], espera: [2, -1, 3, 1] },
    { nombre: "Una detrás de otra", argumentos: [[1, 2, 5, 6], [1, -1, 3, -1], 0, 2], espera: [1, 2, 3, -1] },
    { nombre: "Uno y uno", argumentos: [[9, 4], [-1, -1], 0, 1], espera: [-1, 0] },
    { nombre: "Empate: primero el de a", argumentos: [[5, 5], [-1, -1], 0, 1], espera: [1, -1] },
  ],
  solucion: `function mezclaEnlaces(v, s, a, b) { let fin = -1; while (a !== -1 && b !== -1) { let n; if (v[a] <= v[b]) { n = a; a = s[a]; } else { n = b; b = s[b]; } if (fin !== -1) s[fin] = n; fin = n; } s[fin] = a !== -1 ? a : b; return s; }`,
} satisfies Ejercicio;
