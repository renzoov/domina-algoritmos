import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'tarda', plantilla: 'def tarda(tramos, camino):\n    # Cada tramo: desde, hasta, metros y km por hora. Devuelve los segundos del camino, redondeando hacia arriba cada tramo. Si falta un tramo, -1.\n    return 0\n' },
    javascript: { funcion: 'tarda', plantilla: 'function tarda(tramos, camino) {\n  // Cada tramo: desde, hasta, metros y km por hora. Devuelve los segundos del camino, redondeando hacia arriba cada tramo. Si falta un tramo, -1.\n  return 0;\n}\n' },
    typescript: { funcion: 'tarda', plantilla: 'function tarda(tramos: [number, number, number, number][], camino: number[]): number {\n  // Cada tramo: desde, hasta, metros y km por hora. Devuelve los segundos del camino, redondeando hacia arriba cada tramo. Si falta un tramo, -1.\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "dos tramos", argumentos: [[[1,2,500,50],[2,3,100,30]],[1,2,3]], espera: 48 },
    { nombre: "falta un tramo", argumentos: [[[1,2,500,50]],[1,2,3]], espera: -1 },
    { nombre: "el sentido importa", argumentos: [[[1,2,500,50]],[2,1]], espera: -1 },
    { nombre: "quieto", argumentos: [[[1,2,500,50]],[1]], espera: 0 },
    { nombre: "redondeo por tramo", argumentos: [[[1,2,10,50],[2,3,10,50]],[1,2,3]], espera: 2 },
  ],
  solucion: `function tarda(tramos, camino) { let t = 0; for (let k = 1; k < camino.length; k++) { const x = tramos.find((r) => r[0] === camino[k - 1] && r[1] === camino[k]); if (!x) return -1; t += Math.ceil((x[2] * 3600) / (x[3] * 1000)); } return t; }`,
} satisfies Ejercicio;
