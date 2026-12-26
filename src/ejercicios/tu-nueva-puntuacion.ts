import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'puntuacion', plantilla: 'def puntuacion(nivel, intentos):\n    # Por cada intento, lo esperado es 1 / (1 + 10 elevado a (dificultad - nivel) / 400). Suma 40 por (resultado - esperado). Redondea al final.\n    return nivel\n' },
    javascript: { funcion: 'puntuacion', plantilla: 'function puntuacion(nivel, intentos) {\n  // Por cada intento, lo esperado es 1 / (1 + 10 elevado a (dificultad - nivel) / 400). Suma 40 por (resultado - esperado). Redondea al final.\n  return nivel;\n}\n' },
    typescript: { funcion: 'puntuacion', plantilla: 'function puntuacion(nivel: number, intentos: [number, boolean][]): number {\n  // Por cada intento, lo esperado es 1 / (1 + 10 elevado a (dificultad - nivel) / 400). Suma 40 por (resultado - esperado). Redondea al final.\n  return nivel;\n}\n' },
  },
  pruebas: [
    { nombre: "uno de tu nivel, resuelto", argumentos: [1200,[[1200,true]]], espera: 1220 },
    { nombre: "uno de tu nivel, sin resolver", argumentos: [1200,[[1200,false]]], espera: 1180 },
    { nombre: "uno muy fácil apenas suma", argumentos: [1600,[[800,true]]], espera: 1600 },
    { nombre: "uno muy difícil suma mucho", argumentos: [1200,[[1600,true]]], espera: 1236 },
    { nombre: "sin intentos", argumentos: [1000,[]], espera: 1000 },
  ],
  solucion: `function puntuacion(nivel, intentos) { let r = nivel; for (const [d, ok] of intentos) r += 40 * ((ok ? 1 : 0) - 1 / (1 + 10 ** ((d - r) / 400))); return Math.floor(r + 0.5); }`,
} satisfies Ejercicio;
