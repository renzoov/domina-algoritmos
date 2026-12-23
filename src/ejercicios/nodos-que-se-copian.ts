import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'creados', plantilla: 'def creados(valores):\n    # Un árbol de búsqueda persistente: cada inserción copia los nodos del camino y añade uno. Sin repetidos. ¿Cuántos nodos crea cada inserción?\n    return []\n' },
    javascript: { funcion: 'creados', plantilla: 'function creados(valores) {\n  // Un árbol de búsqueda persistente: cada inserción copia los nodos del camino y añade uno. Sin repetidos. ¿Cuántos nodos crea cada inserción?\n  return [];\n}\n' },
    typescript: { funcion: 'creados', plantilla: 'function creados(valores: number[]): number[] {\n  // Un árbol de búsqueda persistente: cada inserción copia los nodos del camino y añade uno. Sin repetidos. ¿Cuántos nodos crea cada inserción?\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Repartidos", argumentos: [[4, 2, 6, 8]], espera: [1, 2, 2, 3] },
    { nombre: "En fila", argumentos: [[1, 2, 3, 4]], espera: [1, 2, 3, 4] },
    { nombre: "Uno", argumentos: [[9]], espera: [1] },
    { nombre: "Equilibrado", argumentos: [[4, 2, 6, 1, 3, 5, 7]], espera: [1, 2, 2, 3, 3, 3, 3] },
  ],
  solucion: `function creados(vs) { let R = null; return vs.map((v) => { let c = 1, n = R; if (!n) { R = { v }; return 1; } for (;;) { c++; const l = v < n.v ? 'i' : 'd'; if (!n[l]) { n[l] = { v }; return c; } n = n[l]; } }); }`,
} satisfies Ejercicio;
