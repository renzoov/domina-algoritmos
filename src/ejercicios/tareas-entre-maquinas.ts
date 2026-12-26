import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cuando_acaba', plantilla: 'def cuando_acaba(tareas, maquinas):\n    # Reparte así: ordena las tareas de la más larga a la más corta y da cada una a la máquina que lleve menos trabajo. ¿Cuánto trabajo tiene al final la más cargada?\n    return -1\n' },
    javascript: { funcion: 'cuandoAcaba', plantilla: 'function cuandoAcaba(tareas, maquinas) {\n  // Reparte así: ordena las tareas de la más larga a la más corta y da cada una a la máquina que lleve menos trabajo. ¿Cuánto trabajo tiene al final la más cargada?\n  return -1;\n}\n' },
    typescript: { funcion: 'cuandoAcaba', plantilla: 'function cuandoAcaba(tareas: number[], maquinas: number): number {\n  // Reparte así: ordena las tareas de la más larga a la más corta y da cada una a la máquina que lleve menos trabajo. ¿Cuánto trabajo tiene al final la más cargada?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos máquinas", argumentos: [[3, 3, 2, 2, 2], 2], espera: 7 },
    { nombre: "Casi perfecto", argumentos: [[5, 4, 3, 2, 2], 2], espera: 9 },
    { nombre: "Sobran máquinas", argumentos: [[4, 9], 3], espera: 9 },
    { nombre: "Sin tareas", argumentos: [[], 2], espera: 0 },
  ],
  solucion: `function cuandoAcaba(t, m) { const c = Array(m).fill(0); for (const x of [...t].sort((a, b) => b - a)) c[c.indexOf(Math.min(...c))] += x; return Math.max(...c); }`,
} satisfies Ejercicio;
