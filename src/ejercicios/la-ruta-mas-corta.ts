import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ruta', plantilla: 'def ruta(km):\n    # km[a][b] es lo que hay de a a b. Sal del 0, pasa por todos una vez y vuelve al 0. ¿Cuánto mide la vuelta más corta?\n    return 0\n' },
    javascript: { funcion: 'ruta', plantilla: 'function ruta(km) {\n  // km[a][b] es lo que hay de a a b. Sal del 0, pasa por todos una vez y vuelve al 0. ¿Cuánto mide la vuelta más corta?\n  return 0;\n}\n' },
    typescript: { funcion: 'ruta', plantilla: 'function ruta(km: number[][]): number {\n  // km[a][b] es lo que hay de a a b. Sal del 0, pasa por todos una vez y vuelve al 0. ¿Cuánto mide la vuelta más corta?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Los seis sitios", argumentos: [[[0, 18, 14, 25, 14, 11], [18, 0, 22, 10, 8, 11], [14, 22, 0, 32, 15, 21], [25, 10, 32, 0, 18, 15], [14, 8, 15, 18, 0, 12], [11, 11, 21, 15, 12, 0]]], espera: 73 },
    { nombre: "Cuatro sitios", argumentos: [[[0, 10, 15, 20], [10, 0, 35, 25], [15, 35, 0, 30], [20, 25, 30, 0]]], espera: 80 },
    { nombre: "Dos sitios", argumentos: [[[0, 5], [5, 0]]], espera: 10 },
    { nombre: "Ida y vuelta distintas", argumentos: [[[0, 1, 9], [9, 0, 1], [1, 9, 0]]], espera: 3 },
  ],
  solucion: `function ruta(k) { const n = k.length; let b = Infinity; const f = (x, v, c, s) => { if (c === n) { b = Math.min(b, s + k[x][0]); return; } for (let y = 1; y < n; y++) if (!(v & (1 << y))) f(y, v | (1 << y), c + 1, s + k[x][y]); }; f(0, 1, 1, 0); return b; }`,
} satisfies Ejercicio;
