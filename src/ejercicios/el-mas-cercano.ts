import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mas_cercano', plantilla: 'def mas_cercano(lista, x):\n    # La lista está ordenada y tiene al menos un número. Devuelve el más cercano a x; en un empate, el menor\n    return lista[0]\n' },
    javascript: { funcion: 'masCercano', plantilla: 'function masCercano(lista, x) {\n  // La lista está ordenada y tiene al menos un número. Devuelve el más cercano a x; en un empate, el menor\n  return lista[0];\n}\n' },
    typescript: { funcion: 'masCercano', plantilla: 'function masCercano(lista: number[], x: number): number {\n  // La lista está ordenada y tiene al menos un número. Devuelve el más cercano a x; en un empate, el menor\n  return lista[0];\n}\n' },
  },
  pruebas: [
    { nombre: "Entre dos", argumentos: [[2, 5, 9, 14], 10], espera: 9 },
    { nombre: "Empate", argumentos: [[2, 6], 4], espera: 2 },
    { nombre: "Está justo", argumentos: [[2, 5, 9], 5], espera: 5 },
    { nombre: "Menor que todos", argumentos: [[2, 5], -7], espera: 2 },
    { nombre: "Mayor que todos", argumentos: [[2, 5], 100], espera: 5 },
  ],
  solucion: `function masCercano(l, x) { let i = 0, d = l.length - 1; while (i <= d) { const m = (i + d) >> 1; if (l[m] < x) i = m + 1; else d = m - 1; } if (i === 0) return l[0]; if (i === l.length) return l[i - 1]; return x - l[i - 1] <= l[i] - x ? l[i - 1] : l[i]; }`,
} satisfies Ejercicio;
