import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'capital_final', plantilla: 'def capital_final(proyectos, k, capital):\n    # Cada proyecto es [cuánto dinero hay que tener para empezarlo, cuánto se gana]. El dinero no se gasta: al acabar se suma la ganancia. Haciendo como mucho k, de uno en uno, ¿cuánto se puede llegar a tener?\n    return -1\n' },
    javascript: { funcion: 'capitalFinal', plantilla: 'function capitalFinal(proyectos, k, capital) {\n  // Cada proyecto es [cuánto dinero hay que tener para empezarlo, cuánto se gana]. El dinero no se gasta: al acabar se suma la ganancia. Haciendo como mucho k, de uno en uno, ¿cuánto se puede llegar a tener?\n  return -1;\n}\n' },
    typescript: { funcion: 'capitalFinal', plantilla: 'function capitalFinal(proyectos: [number, number][], k: number, capital: number): number {\n  // Cada proyecto es [cuánto dinero hay que tener para empezarlo, cuánto se gana]. El dinero no se gasta: al acabar se suma la ganancia. Haciendo como mucho k, de uno en uno, ¿cuánto se puede llegar a tener?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos proyectos", argumentos: [[[0, 1], [1, 2], [1, 3]], 2, 0], espera: 4 },
    { nombre: "No alcanza", argumentos: [[[5, 100]], 3, 4], espera: 4 },
    { nombre: "Uno abre otro", argumentos: [[[0, 2], [2, 5], [7, 50], [0, 1]], 3, 0], espera: 57 },
    { nombre: "Menos proyectos que k", argumentos: [[[0, 1]], 5, 10], espera: 11 },
    { nombre: "Ninguno", argumentos: [[], 2, 3], espera: 3 },
  ],
  solucion: `function capitalFinal(ps, k, c) { const q = ps.slice(); while (k-- > 0) { const l = q.filter((p) => p[0] <= c); if (!l.length) break; l.sort((a, b) => b[1] - a[1]); c += l[0][1]; q.splice(q.indexOf(l[0]), 1); } return c; }`,
} satisfies Ejercicio;
