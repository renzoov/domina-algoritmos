import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'quita', plantilla: 'def quita(calles, cruce):\n    # Cada calle es [a, b, km] con a < b, y no hay dos entre los mismos cruces. Quita un cruce y sus calles, y deja un atajo entre cada pareja de cruces que unía, con la suma de km. Si ya había calle entre ellos, quédate con la más corta. Devuelve las calles ordenadas\n    return None\n' },
    javascript: { funcion: 'quita', plantilla: 'function quita(calles, cruce) {\n  // Cada calle es [a, b, km] con a < b, y no hay dos entre los mismos cruces. Quita un cruce y sus calles, y deja un atajo entre cada pareja de cruces que unía, con la suma de km. Si ya había calle entre ellos, quédate con la más corta. Devuelve las calles ordenadas\n  return null;\n}\n' },
    typescript: { funcion: 'quita', plantilla: 'function quita(calles: number[][], cruce: number): number[][] {\n  // Cada calle es [a, b, km] con a < b, y no hay dos entre los mismos cruces. Quita un cruce y sus calles, y deja un atajo entre cada pareja de cruces que unía, con la suma de km. Si ya había calle entre ellos, quédate con la más corta. Devuelve las calles ordenadas\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Un atajo", argumentos: [[[0, 1, 2], [1, 2, 3]], 1], espera: [[0, 2, 5]] },
    { nombre: "La calle ya era mejor", argumentos: [[[0, 1, 2], [0, 2, 4], [1, 2, 3]], 1], espera: [[0, 2, 4]] },
    { nombre: "Une a tres", argumentos: [[[0, 3, 1], [1, 3, 2], [2, 3, 4]], 3], espera: [[0, 1, 3], [0, 2, 5], [1, 2, 6]] },
    { nombre: "Callejón", argumentos: [[[0, 1, 7], [1, 2, 1]], 2], espera: [[0, 1, 7]] },
  ],
  solucion: `function quita(cs, v) { const m = new Map(), ve = []; for (const [a, b, k] of cs) { if (a === v) ve.push([b, k]); else if (b === v) ve.push([a, k]); else m.set(a + ',' + b, k); } for (const [a, x] of ve) for (const [b, y] of ve) if (a < b) { const c = a + ',' + b; m.set(c, Math.min(m.get(c) ?? Infinity, x + y)); } return [...m].map(([c, k]) => [...c.split(',').map(Number), k]).sort((p, q) => p[0] - q[0] || p[1] - q[1]); }`,
} satisfies Ejercicio;
