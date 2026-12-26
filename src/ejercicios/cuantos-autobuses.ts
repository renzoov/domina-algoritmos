import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'autobuses', plantilla: 'def autobuses(lineas, desde, hasta):\n    # Cada línea de autobús pasa por unas paradas y da vueltas sin fin. ¿Cuántos autobuses hay que tomar, como mínimo, para ir de una parada a otra? Si no se puede, -1\n    return None\n' },
    javascript: { funcion: 'autobuses', plantilla: 'function autobuses(lineas, desde, hasta) {\n  // Cada línea de autobús pasa por unas paradas y da vueltas sin fin. ¿Cuántos autobuses hay que tomar, como mínimo, para ir de una parada a otra? Si no se puede, -1\n  return null;\n}\n' },
    typescript: { funcion: 'autobuses', plantilla: 'function autobuses(lineas: number[][], desde: number, hasta: number): number {\n  // Cada línea de autobús pasa por unas paradas y da vueltas sin fin. ¿Cuántos autobuses hay que tomar, como mínimo, para ir de una parada a otra? Si no se puede, -1\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Un transbordo", argumentos: [[[1, 2, 7], [3, 6, 7]], 1, 6], espera: 2 },
    { nombre: "Ya estás", argumentos: [[[1, 2]], 2, 2], espera: 0 },
    { nombre: "No se puede", argumentos: [[[1, 2], [3, 4]], 1, 4], espera: -1 },
    { nombre: "Mejor uno directo", argumentos: [[[1, 2], [2, 3], [3, 4], [1, 9, 4]], 1, 4], espera: 1 },
    { nombre: "Tres", argumentos: [[[1, 2], [2, 3], [3, 4]], 1, 4], espera: 3 },
  ],
  solucion: `function autobuses(l, a, b) { const q = [[a, 0]], v = new Set([a]), u = new Set(); for (const [p, n] of q) { if (p === b) return n; l.forEach((x, i) => { if (u.has(i) || !x.includes(p)) return; u.add(i); for (const y of x) if (!v.has(y)) { v.add(y); q.push([y, n + 1]); } }); } return -1; }`,
} satisfies Ejercicio;
