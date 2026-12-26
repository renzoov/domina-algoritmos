import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'es_hora', plantilla: 'def es_hora(texto):\n    # ¿Es una hora de 24 horas, con dos cifras, dos puntos y dos cifras? De 00:00 a 23:59\n    return None\n' },
    javascript: { funcion: 'esHora', plantilla: 'function esHora(texto) {\n  // ¿Es una hora de 24 horas, con dos cifras, dos puntos y dos cifras? De 00:00 a 23:59\n  return null;\n}\n' },
    typescript: { funcion: 'esHora', plantilla: 'function esHora(texto: string): boolean {\n  // ¿Es una hora de 24 horas, con dos cifras, dos puntos y dos cifras? De 00:00 a 23:59\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Válida", argumentos: ["09:45"], espera: true },
    { nombre: "No existe", argumentos: ["24:00"], espera: false },
    { nombre: "Falta una cifra", argumentos: ["9:45"], espera: false },
    { nombre: "Minutos de más", argumentos: ["12:60"], espera: false },
    { nombre: "Con algo detrás", argumentos: ["12:30h"], espera: false },
    { nombre: "La última", argumentos: ["23:59"], espera: true },
  ],
  solucion: `function esHora(t) { return /^([01]\\d|2[0-3]):[0-5]\\d$/.test(t); }`,
} satisfies Ejercicio;
