import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'principio_y_final', plantilla: 'def principio_y_final(texto):\n    # ¿Qué largos L cumplen que las L primeras letras son iguales a las L últimas? De menor a mayor, con el texto entero\n    return []\n' },
    javascript: { funcion: 'principioYFinal', plantilla: 'function principioYFinal(texto) {\n  // ¿Qué largos L cumplen que las L primeras letras son iguales a las L últimas? De menor a mayor, con el texto entero\n  return [];\n}\n' },
    typescript: { funcion: 'principioYFinal', plantilla: 'function principioYFinal(texto: string): number[] {\n  // ¿Qué largos L cumplen que las L primeras letras son iguales a las L últimas? De menor a mayor, con el texto entero\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Tres largos", argumentos: ["ababa"], espera: [1, 3, 5] },
    { nombre: "Solo el entero", argumentos: ["sol"], espera: [3] },
    { nombre: "Todas iguales", argumentos: ["aaa"], espera: [1, 2, 3] },
    { nombre: "Con centro", argumentos: ["ABABCABAB"], espera: [2, 4, 9] },
  ],
  solucion: `function principioYFinal(t) { const r = []; for (let L = 1; L <= t.length; L++) if (t.slice(0, L) === t.slice(t.length - L)) r.push(L); return r; }`,
} satisfies Ejercicio;
