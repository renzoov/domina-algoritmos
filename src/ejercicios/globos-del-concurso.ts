import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'globos', plantilla: 'def globos(resueltos):\n    # Un globo por cada problema resuelto. El primero de todos en resolver cada letra se lleva dos.\n    return 0\n' },
    javascript: { funcion: 'globos', plantilla: 'function globos(resueltos) {\n  // Un globo por cada problema resuelto. El primero de todos en resolver cada letra se lleva dos.\n  return 0;\n}\n' },
    typescript: { funcion: 'globos', plantilla: 'function globos(resueltos: string): number {\n  // Un globo por cada problema resuelto. El primero de todos en resolver cada letra se lleva dos.\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "repetidas", argumentos: ["ABAC"], espera: 7 },
    { nombre: "todas iguales", argumentos: ["AAAA"], espera: 5 },
    { nombre: "nadie resuelve", argumentos: [""], espera: 0 },
    { nombre: "todas distintas", argumentos: ["DCBA"], espera: 8 },
  ],
  solucion: `function globos(resueltos) { return resueltos.length + new Set(resueltos).size; }`,
} satisfies Ejercicio;
