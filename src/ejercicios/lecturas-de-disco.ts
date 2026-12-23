import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'lecturas', plantilla: 'def lecturas(datos, por_nodo):\n    # Cada nodo leído del disco separa los candidatos en «porNodo» partes. ¿Cuántas lecturas hacen falta, como mucho, para dejar uno solo?\n    return 0\n' },
    javascript: { funcion: 'lecturas', plantilla: 'function lecturas(datos, porNodo) {\n  // Cada nodo leído del disco separa los candidatos en «porNodo» partes. ¿Cuántas lecturas hacen falta, como mucho, para dejar uno solo?\n  return 0;\n}\n' },
    typescript: { funcion: 'lecturas', plantilla: 'function lecturas(datos: number, porNodo: number): number {\n  // Cada nodo leído del disco separa los candidatos en «porNodo» partes. ¿Cuántas lecturas hacen falta, como mucho, para dejar uno solo?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Binario", argumentos: [1000000, 2], espera: 20 },
    { nombre: "Con cien partes", argumentos: [1000000, 100], espera: 3 },
    { nombre: "Justo por encima", argumentos: [101, 100], espera: 2 },
    { nombre: "Uno solo", argumentos: [1, 100], espera: 0 },
    { nombre: "Muchísimos", argumentos: [1000000000, 500], espera: 4 },
  ],
  solucion: `function lecturas(n, k) { let c = 0, alcanza = 1; while (alcanza < n) { alcanza *= k; c++; } return c; }`,
} satisfies Ejercicio;
