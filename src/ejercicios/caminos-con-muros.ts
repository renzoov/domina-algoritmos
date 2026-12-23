import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'caminos', plantilla: 'def caminos(mapa):\n    # "." es libre y "#" es muro. De la esquina de arriba a la izquierda a la de abajo a la derecha, solo hacia la derecha o hacia abajo. ¿Cuántos caminos hay?\n    return -1\n' },
    javascript: { funcion: 'caminos', plantilla: 'function caminos(mapa) {\n  // "." es libre y "#" es muro. De la esquina de arriba a la izquierda a la de abajo a la derecha, solo hacia la derecha o hacia abajo. ¿Cuántos caminos hay?\n  return -1;\n}\n' },
    typescript: { funcion: 'caminos', plantilla: 'function caminos(mapa: string[]): number {\n  // "." es libre y "#" es muro. De la esquina de arriba a la izquierda a la de abajo a la derecha, solo hacia la derecha o hacia abajo. ¿Cuántos caminos hay?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "El de la lección", argumentos: [["....", ".#..", "...."]], espera: 4 },
    { nombre: "Sin muros", argumentos: [["...", "...", "..."]], espera: 6 },
    { nombre: "Cerrado", argumentos: [[".#", "#."]], espera: 0 },
    { nombre: "La salida es un muro", argumentos: [["#."]], espera: 0 },
    { nombre: "Una casilla", argumentos: [["."]], espera: 1 },
  ],
  solucion: `function caminos(m) { const d = Array(m[0].length).fill(0); d[0] = 1; for (const f of m) for (let c = 0; c < d.length; c++) d[c] = f[c] === '#' ? 0 : d[c] + (c ? d[c - 1] : 0); return d.at(-1); }`,
} satisfies Ejercicio;
