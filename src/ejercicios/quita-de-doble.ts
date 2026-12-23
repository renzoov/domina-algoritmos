import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'quitar', plantilla: 'def quitar(anterior, siguiente, i):\n    # Une a los vecinos del nodo i, deja sus dos enlaces en -1 y devuelve [anterior, siguiente]\n    return [anterior, siguiente]\n' },
    javascript: { funcion: 'quitar', plantilla: 'function quitar(anterior, siguiente, i) {\n  // Une a los vecinos del nodo i, deja sus dos enlaces en -1 y devuelve [anterior, siguiente]\n  return [anterior, siguiente];\n}\n' },
    typescript: { funcion: 'quitar', plantilla: 'function quitar(anterior: number[], siguiente: number[], i: number): [number[], number[]] {\n  // Une a los vecinos del nodo i, deja sus dos enlaces en -1 y devuelve [anterior, siguiente]\n  return [anterior, siguiente];\n}\n' },
  },
  pruebas: [
    { nombre: "Uno del medio", argumentos: [[-1, 0, 1], [1, 2, -1], 1], espera: [[-1, -1, 0], [2, -1, -1]] },
    { nombre: "El primero", argumentos: [[-1, 0, 1], [1, 2, -1], 0], espera: [[-1, -1, 1], [-1, 2, -1]] },
    { nombre: "El último", argumentos: [[-1, 0, 1], [1, 2, -1], 2], espera: [[-1, 0, -1], [1, -1, -1]] },
    { nombre: "El único", argumentos: [[-1], [-1], 0], espera: [[-1], [-1]] },
  ],
  solucion: `function quitar(a, s, i) { const p = a[i], q = s[i]; if (p !== -1) s[p] = q; if (q !== -1) a[q] = p; a[i] = s[i] = -1; return [a, s]; }`,
} satisfies Ejercicio;
