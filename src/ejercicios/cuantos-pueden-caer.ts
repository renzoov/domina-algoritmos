import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'sigue_vivo', plantilla: 'def sigue_vivo(servidores, grupos):\n    # Una avería parte la red. «grupos» dice cuántos servidores han quedado juntos en cada trozo; los demás se han apagado. Solo puede decidir un grupo con más de la mitad del TOTAL de servidores. ¿Qué grupo sigue (su posición)? -1 si ninguno\n    return None\n' },
    javascript: { funcion: 'sigueVivo', plantilla: 'function sigueVivo(servidores, grupos) {\n  // Una avería parte la red. «grupos» dice cuántos servidores han quedado juntos en cada trozo; los demás se han apagado. Solo puede decidir un grupo con más de la mitad del TOTAL de servidores. ¿Qué grupo sigue (su posición)? -1 si ninguno\n  return null;\n}\n' },
    typescript: { funcion: 'sigueVivo', plantilla: 'function sigueVivo(servidores: number, grupos: number[]): number {\n  // Una avería parte la red. «grupos» dice cuántos servidores han quedado juntos en cada trozo; los demás se han apagado. Solo puede decidir un grupo con más de la mitad del TOTAL de servidores. ¿Qué grupo sigue (su posición)? -1 si ninguno\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres y dos", argumentos: [5, [2, 3]], espera: 1 },
    { nombre: "Con uno apagado", argumentos: [5, [2, 2]], espera: -1 },
    { nombre: "Mitad y mitad", argumentos: [4, [2, 2]], espera: -1 },
    { nombre: "Quedan los justos", argumentos: [7, [1, 4, 1]], espera: 1 },
  ],
  solucion: `function sigueVivo(n, g) { return g.findIndex((x) => x * 2 > n); }`,
} satisfies Ejercicio;
