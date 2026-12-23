import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ordena_temperaturas', plantilla: 'def ordena_temperaturas(lista):\n    # Son enteros, algunos negativos, y todos parecidos. Ordénalos contando, con una casilla por cada valor entre el menor y el mayor\n    return lista\n' },
    javascript: { funcion: 'ordenaTemperaturas', plantilla: 'function ordenaTemperaturas(lista) {\n  // Son enteros, algunos negativos, y todos parecidos. Ordénalos contando, con una casilla por cada valor entre el menor y el mayor\n  return lista;\n}\n' },
    typescript: { funcion: 'ordenaTemperaturas', plantilla: 'function ordenaTemperaturas(lista: number[]): number[] {\n  // Son enteros, algunos negativos, y todos parecidos. Ordénalos contando, con una casilla por cada valor entre el menor y el mayor\n  return lista;\n}\n' },
  },
  pruebas: [
    { nombre: "Con negativos", argumentos: [[3, -2, 0, 3, -5]], espera: [-5, -2, 0, 3, 3] },
    { nombre: "Lejos del cero", argumentos: [[1002, 1000, 1001]], espera: [1000, 1001, 1002] },
    { nombre: "Todos iguales", argumentos: [[-4, -4]], espera: [-4, -4] },
    { nombre: "Uno", argumentos: [[7]], espera: [7] },
    { nombre: "Vacía", argumentos: [[]], espera: [] },
  ],
  solucion: `function ordenaTemperaturas(l) { if (!l.length) return l; const m = Math.min(...l), v = Array(Math.max(...l) - m + 1).fill(0), r = []; for (const x of l) v[x - m]++; v.forEach((n, i) => { for (let j = 0; j < n; j++) r.push(i + m); }); return r; }`,
} satisfies Ejercicio;
