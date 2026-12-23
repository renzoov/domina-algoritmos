import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'peaje', plantilla: 'def peaje(precios):\n    # Pisar el escalón i cuesta precios[i]. Puedes empezar en el 0 o en el 1, y subir de 1 en 1 o de 2 en 2. ¿Cuánto cuesta, como mínimo, pasar del último?\n    return 0\n' },
    javascript: { funcion: 'peaje', plantilla: 'function peaje(precios) {\n  // Pisar el escalón i cuesta precios[i]. Puedes empezar en el 0 o en el 1, y subir de 1 en 1 o de 2 en 2. ¿Cuánto cuesta, como mínimo, pasar del último?\n  return 0;\n}\n' },
    typescript: { funcion: 'peaje', plantilla: 'function peaje(precios: number[]): number {\n  // Pisar el escalón i cuesta precios[i]. Puedes empezar en el 0 o en el 1, y subir de 1 en 1 o de 2 en 2. ¿Cuánto cuesta, como mínimo, pasar del último?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres escalones", argumentos: [[10, 15, 20]], espera: 15 },
    { nombre: "Saltando los caros", argumentos: [[1, 100, 1, 1, 1, 100, 1, 1, 100, 1]], espera: 6 },
    { nombre: "Dos", argumentos: [[3, 7]], espera: 3 },
  ],
  solucion: `function peaje(p) { let a = 0, b = 0; for (let i = 2; i <= p.length; i++) [a, b] = [b, Math.min(b + p[i - 1], a + p[i - 2])]; return b; }`,
} satisfies Ejercicio;
