import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'rondas', plantilla: 'def rondas(jugadores):\n    # Torneo por parejas: en cada ronda pasa la mitad, y si son impares, uno pasa sin jugar. ¿Cuántas rondas hacen falta para que quede uno?\n    return 0\n' },
    javascript: { funcion: 'rondas', plantilla: 'function rondas(jugadores) {\n  // Torneo por parejas: en cada ronda pasa la mitad, y si son impares, uno pasa sin jugar. ¿Cuántas rondas hacen falta para que quede uno?\n  return 0;\n}\n' },
    typescript: { funcion: 'rondas', plantilla: 'function rondas(jugadores: number): number {\n  // Torneo por parejas: en cada ronda pasa la mitad, y si son impares, uno pasa sin jugar. ¿Cuántas rondas hacen falta para que quede uno?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Ocho", argumentos: [8], espera: 3 },
    { nombre: "Uno solo", argumentos: [1], espera: 0 },
    { nombre: "Cinco", argumentos: [5], espera: 3 },
    { nombre: "Mil", argumentos: [1000], espera: 10 },
  ],
  solucion: `function rondas(n) { let r = 0; while (n > 1) { n = Math.ceil(n / 2); r++; } return r; }`,
} satisfies Ejercicio;
