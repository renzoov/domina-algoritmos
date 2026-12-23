import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'es_estable', plantilla: 'def es_estable(resultado):\n    # Cada dato es [llave, posición que tenía antes]. El resultado ya está en orden de llave. ¿Los empates conservan su orden?\n    return True\n' },
    javascript: { funcion: 'esEstable', plantilla: 'function esEstable(resultado) {\n  // Cada dato es [llave, posición que tenía antes]. El resultado ya está en orden de llave. ¿Los empates conservan su orden?\n  return true;\n}\n' },
    typescript: { funcion: 'esEstable', plantilla: 'function esEstable(resultado: number[][]): boolean {\n  // Cada dato es [llave, posición que tenía antes]. El resultado ya está en orden de llave. ¿Los empates conservan su orden?\n  return true;\n}\n' },
  },
  pruebas: [
    { nombre: "Sí", argumentos: [[[5, 1], [5, 3], [8, 0], [8, 2]]], espera: true },
    { nombre: "No", argumentos: [[[5, 1], [5, 3], [8, 2], [8, 0]]], espera: false },
    { nombre: "Sin empates", argumentos: [[[1, 9], [2, 4], [3, 0]]], espera: true },
    { nombre: "Uno", argumentos: [[[7, 0]]], espera: true },
    { nombre: "Vacía", argumentos: [[]], espera: true },
  ],
  solucion: `function esEstable(r) { for (let i = 1; i < r.length; i++) if (r[i][0] === r[i - 1][0] && r[i][1] < r[i - 1][1]) return false; return true; }`,
} satisfies Ejercicio;
