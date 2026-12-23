import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'circulo', plantilla: 'def circulo(monedas):\n    # Las casas están en círculo: la primera y la última también son vecinas. ¿Cuánto se puede reunir, sin elegir dos vecinas?\n    return 0\n' },
    javascript: { funcion: 'circulo', plantilla: 'function circulo(monedas) {\n  // Las casas están en círculo: la primera y la última también son vecinas. ¿Cuánto se puede reunir, sin elegir dos vecinas?\n  return 0;\n}\n' },
    typescript: { funcion: 'circulo', plantilla: 'function circulo(monedas: number[]): number {\n  // Las casas están en círculo: la primera y la última también son vecinas. ¿Cuánto se puede reunir, sin elegir dos vecinas?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres", argumentos: [[2, 3, 2]], espera: 3 },
    { nombre: "Cuatro", argumentos: [[1, 2, 3, 1]], espera: 4 },
    { nombre: "Las de la lección", argumentos: [[6, 7, 1, 3, 8, 2, 4]], espera: 19 },
    { nombre: "Una", argumentos: [[5]], espera: 5 },
    { nombre: "Ninguna", argumentos: [[]], espera: 0 },
  ],
  solucion: `function circulo(m) { if (m.length < 2) return m[0] ?? 0; const f = (x) => { let a = 0, b = 0; for (const v of x) [a, b] = [b, Math.max(b, a + v)]; return b; }; return Math.max(f(m.slice(1)), f(m.slice(0, -1))); }`,
} satisfies Ejercicio;
