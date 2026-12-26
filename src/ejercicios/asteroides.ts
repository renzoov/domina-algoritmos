import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'asteroides', plantilla: 'def asteroides(rocas):\n    # Cada roca tiene su tamaño; positiva va a la derecha y negativa, a la izquierda, todas igual de rápido. Al chocar se rompe la pequeña, y si son iguales, las dos. ¿Cuáles quedan?\n    return None\n' },
    javascript: { funcion: 'asteroides', plantilla: 'function asteroides(rocas) {\n  // Cada roca tiene su tamaño; positiva va a la derecha y negativa, a la izquierda, todas igual de rápido. Al chocar se rompe la pequeña, y si son iguales, las dos. ¿Cuáles quedan?\n  return null;\n}\n' },
    typescript: { funcion: 'asteroides', plantilla: 'function asteroides(rocas: number[]): number[] {\n  // Cada roca tiene su tamaño; positiva va a la derecha y negativa, a la izquierda, todas igual de rápido. Al chocar se rompe la pequeña, y si son iguales, las dos. ¿Cuáles quedan?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Gana la grande", argumentos: [[5, 10, -5]], espera: [5, 10] },
    { nombre: "Iguales", argumentos: [[8, -8]], espera: [] },
    { nombre: "Varios choques", argumentos: [[10, 2, -5]], espera: [10] },
    { nombre: "No se encuentran", argumentos: [[-2, -1, 1, 2]], espera: [-2, -1, 1, 2] },
    { nombre: "Arrasa", argumentos: [[1, 2, 3, -9]], espera: [-9] },
  ],
  solucion: `function asteroides(rs) { const p = []; for (const r of rs) { let viva = true; while (viva && r < 0 && p.length && p[p.length - 1] > 0) { const t = p[p.length - 1]; if (t <= -r) p.pop(); if (t >= -r) viva = false; } if (viva) p.push(r); } return p; }`,
} satisfies Ejercicio;
