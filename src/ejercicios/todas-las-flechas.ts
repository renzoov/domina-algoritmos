import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'acepta', plantilla: 'def acepta(flechas, finales, texto):\n    # Cada flecha es [desde, letra, hasta], y puede haber varias con la misma letra. Se empieza en el 0. ¿Hay algún camino que acabe en un final?\n    return None\n' },
    javascript: { funcion: 'acepta', plantilla: 'function acepta(flechas, finales, texto) {\n  // Cada flecha es [desde, letra, hasta], y puede haber varias con la misma letra. Se empieza en el 0. ¿Hay algún camino que acabe en un final?\n  return null;\n}\n' },
    typescript: { funcion: 'acepta', plantilla: 'function acepta(flechas: [number, string, number][], finales: number[], texto: string): boolean {\n  // Cada flecha es [desde, letra, hasta], y puede haber varias con la misma letra. Se empieza en el 0. ¿Hay algún camino que acabe en un final?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Acaba en ab", argumentos: [[[0, "a", 0], [0, "b", 0], [0, "a", 1], [1, "b", 2]], [2], "aab"], espera: true },
    { nombre: "No acaba en ab", argumentos: [[[0, "a", 0], [0, "b", 0], [0, "a", 1], [1, "b", 2]], [2], "aba"], espera: false },
    { nombre: "Texto vacío", argumentos: [[[0, "a", 0]], [0], ""], espera: true },
    { nombre: "Sin flecha", argumentos: [[[0, "a", 1]], [1], "b"], espera: false },
    { nombre: "Muchas letras", argumentos: [[[0, "a", 0], [0, "a", 1], [1, "a", 0], [1, "b", 2]], [2], "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaab"], espera: true },
  ],
  solucion: `function acepta(fs, fin, t) { let s = new Set([0]); for (const c of t) s = new Set(fs.filter(([d, l]) => s.has(d) && l === c).map((f) => f[2])); return fin.some((e) => s.has(e)); }`,
} satisfies Ejercicio;
