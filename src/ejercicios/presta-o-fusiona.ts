import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'repara', plantilla: 'def repara(izquierda, separador, hoja, minimo):\n    # A la hoja le falta una clave para el mínimo. Si a su hermana izquierda le sobra, pide prestado: [izquierda, [separador nuevo], hoja]. Si no, fusiona todo en [nodo]\n    return []\n' },
    javascript: { funcion: 'repara', plantilla: 'function repara(izquierda, separador, hoja, minimo) {\n  // A la hoja le falta una clave para el mínimo. Si a su hermana izquierda le sobra, pide prestado: [izquierda, [separador nuevo], hoja]. Si no, fusiona todo en [nodo]\n  return [];\n}\n' },
    typescript: { funcion: 'repara', plantilla: 'function repara(izquierda: number[], separador: number, hoja: number[], minimo: number): number[][] {\n  // A la hoja le falta una clave para el mínimo. Si a su hermana izquierda le sobra, pide prestado: [izquierda, [separador nuevo], hoja]. Si no, fusiona todo en [nodo]\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Presta", argumentos: [[10, 15, 20], 30, [40], 2], espera: [[10, 15], [20], [30, 40]] },
    { nombre: "Fusiona", argumentos: [[10, 15], 30, [40], 2], espera: [[10, 15, 30, 40]] },
    { nombre: "La hoja quedó vacía", argumentos: [[5, 8], 10, [], 1], espera: [[5], [8], [10]] },
    { nombre: "Vacía y sin ayuda", argumentos: [[5], 10, [], 1], espera: [[5, 10]] },
  ],
  solucion: `function repara(i, s, h, m) { if (i.length > m) { const u = i.pop(); return [i, [u], [s, ...h]]; } return [[...i, s, ...h]]; }`,
} satisfies Ejercicio;
