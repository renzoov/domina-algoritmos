import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'lecturas', plantilla: 'def lecturas(acciones):\n    # Acciones: ["pon", llave, valor, momento] y ["lee", llave, momento]. Una lectura da el valor que tenía la llave en ese momento: el último puesto entonces o antes. Si no había, null. Los momentos de «pon» van creciendo\n    return None\n' },
    javascript: { funcion: 'lecturas', plantilla: 'function lecturas(acciones) {\n  // Acciones: ["pon", llave, valor, momento] y ["lee", llave, momento]. Una lectura da el valor que tenía la llave en ese momento: el último puesto entonces o antes. Si no había, null. Los momentos de «pon» van creciendo\n  return undefined;\n}\n' },
    typescript: { funcion: 'lecturas', plantilla: 'function lecturas(acciones: (string | number)[][]): (string | null)[] {\n  // Acciones: ["pon", llave, valor, momento] y ["lee", llave, momento]. Una lectura da el valor que tenía la llave en ese momento: el último puesto entonces o antes. Si no había, null. Los momentos de «pon» van creciendo\n  return undefined;\n}\n' },
  },
  pruebas: [
    { nombre: "Antes, justo y después", argumentos: [[["pon", "luz", "verde", 5], ["pon", "luz", "roja", 9], ["lee", "luz", 4], ["lee", "luz", 5], ["lee", "luz", 8], ["lee", "luz", 30]]], espera: [null, "verde", "verde", "roja"] },
    { nombre: "Dos llaves", argumentos: [[["pon", "a", "x", 1], ["pon", "b", "y", 2], ["lee", "a", 2], ["lee", "b", 1]]], espera: ["x", null] },
    { nombre: "Llave que no existe", argumentos: [[["lee", "z", 7]]], espera: [null] },
    { nombre: "Sin lecturas", argumentos: [[["pon", "a", "x", 1]]], espera: [] },
  ],
  solucion: `function lecturas(as) { const m = {}, r = []; for (const [o, k, b, t] of as) { if (o === 'pon') (m[k] = m[k] || []).push([t, b]); else { const xs = m[k] || []; let a = 0, z = xs.length; while (a < z) { const c = (a + z) >> 1; if (xs[c][0] <= b) a = c + 1; else z = c; } r.push(a ? xs[a - 1][1] : null); } } return r; }`,
} satisfies Ejercicio;
