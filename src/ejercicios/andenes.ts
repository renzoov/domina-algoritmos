import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'andenes', plantilla: 'def andenes(trenes):\n    # Cada tren es [llega, sale]. Un tren ocupa el andén también en el minuto en que sale. ¿Cuántos andenes hacen falta?\n    return -1\n' },
    javascript: { funcion: 'andenes', plantilla: 'function andenes(trenes) {\n  // Cada tren es [llega, sale]. Un tren ocupa el andén también en el minuto en que sale. ¿Cuántos andenes hacen falta?\n  return -1;\n}\n' },
    typescript: { funcion: 'andenes', plantilla: 'function andenes(trenes: [number, number][]): number {\n  // Cada tren es [llega, sale]. Un tren ocupa el andén también en el minuto en que sale. ¿Cuántos andenes hacen falta?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Coinciden en un minuto", argumentos: [[[900, 910], [910, 920]]], espera: 2 },
    { nombre: "No coinciden", argumentos: [[[900, 910], [911, 920]]], espera: 1 },
    { nombre: "Tres a la vez", argumentos: [[[900, 950], [905, 930], [910, 915], [940, 960]]], espera: 3 },
    { nombre: "Ninguno", argumentos: [[]], espera: 0 },
    { nombre: "Todos juntos", argumentos: [[[1, 2], [1, 2], [1, 2]]], espera: 3 },
  ],
  solucion: `function andenes(t) { return t.reduce((m, [x]) => Math.max(m, t.filter(([a, b]) => a <= x && x <= b).length), 0); }`,
} satisfies Ejercicio;
