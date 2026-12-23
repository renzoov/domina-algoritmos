import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'dia', plantilla: 'def dia(hoy, dias):\n    # Los días van de 0 (lunes) a 6 (domingo). ¿Qué día será dentro de esos días? Si es negativo, es hacia atrás\n    return -1\n' },
    javascript: { funcion: 'dia', plantilla: 'function dia(hoy, dias) {\n  // Los días van de 0 (lunes) a 6 (domingo). ¿Qué día será dentro de esos días? Si es negativo, es hacia atrás\n  return -1;\n}\n' },
    typescript: { funcion: 'dia', plantilla: 'function dia(hoy: number, dias: number): number {\n  // Los días van de 0 (lunes) a 6 (domingo). ¿Qué día será dentro de esos días? Si es negativo, es hacia atrás\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Mañana de domingo", argumentos: [6, 1], espera: 0 },
    { nombre: "Diez días después", argumentos: [2, 10], espera: 5 },
    { nombre: "Hace tres días", argumentos: [1, -3], espera: 5 },
    { nombre: "Hace mucho", argumentos: [0, -1000000], espera: 6 },
    { nombre: "Una semana atrás", argumentos: [4, -7], espera: 4 },
  ],
  solucion: `function dia(h, d) { return ((h + d) % 7 + 7) % 7; }`,
} satisfies Ejercicio;
