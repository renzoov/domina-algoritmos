import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'paradas', plantilla: 'def paradas(estaciones, deposito, destino):\n    # Sales del kilómetro 0 con el depósito lleno, que da para esos kilómetros. Las estaciones van en orden. ¿Cuántas paradas hacen falta, como mínimo? Si no se llega, -1\n    return 0\n' },
    javascript: { funcion: 'paradas', plantilla: 'function paradas(estaciones, deposito, destino) {\n  // Sales del kilómetro 0 con el depósito lleno, que da para esos kilómetros. Las estaciones van en orden. ¿Cuántas paradas hacen falta, como mínimo? Si no se llega, -1\n  return 0;\n}\n' },
    typescript: { funcion: 'paradas', plantilla: 'function paradas(estaciones: number[], deposito: number, destino: number): number {\n  // Sales del kilómetro 0 con el depósito lleno, que da para esos kilómetros. Las estaciones van en orden. ¿Cuántas paradas hacen falta, como mínimo? Si no se llega, -1\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos paradas", argumentos: [[200, 375, 550, 750], 400, 950], espera: 2 },
    { nombre: "Sin parar", argumentos: [[100], 500, 400], espera: 0 },
    { nombre: "Imposible", argumentos: [[100, 600], 400, 800], espera: -1 },
    { nombre: "Justo al llegar", argumentos: [[400, 800], 400, 1200], espera: 2 },
    { nombre: "Sin estaciones", argumentos: [[], 100, 150], espera: -1 },
  ],
  solucion: `function paradas(e, d, f) { let p = 0, u = 0, c = 0; for (const x of [...e, f]) { if (x - u > d) { if (p === u) return -1; u = p; c++; if (x - u > d) return -1; } p = x; } return c; }`,
} satisfies Ejercicio;
