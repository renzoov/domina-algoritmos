import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cruce', plantilla: 'def cruce(a, b):\n    # Los ratos libres de dos personas, cada lista ordenada y sin choques. ¿En qué ratos están libres las dos? No cuentan los de duración cero\n    return None\n' },
    javascript: { funcion: 'cruce', plantilla: 'function cruce(a, b) {\n  // Los ratos libres de dos personas, cada lista ordenada y sin choques. ¿En qué ratos están libres las dos? No cuentan los de duración cero\n  return null;\n}\n' },
    typescript: { funcion: 'cruce', plantilla: 'function cruce(a: [number, number][], b: [number, number][]): [number, number][] {\n  // Los ratos libres de dos personas, cada lista ordenada y sin choques. ¿En qué ratos están libres las dos? No cuentan los de duración cero\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres cruces", argumentos: [[[0, 2], [5, 10], [13, 20]], [[1, 5], [8, 15]]], espera: [[1, 2], [8, 10], [13, 15]] },
    { nombre: "Uno dentro", argumentos: [[[1, 10]], [[3, 5]]], espera: [[3, 5]] },
    { nombre: "Solo se tocan", argumentos: [[[1, 3]], [[3, 6]]], espera: [] },
    { nombre: "Una vacía", argumentos: [[], [[1, 2]]], espera: [] },
  ],
  solucion: `function cruce(a, b) { const r = []; let i = 0, j = 0; while (i < a.length && j < b.length) { const x = Math.max(a[i][0], b[j][0]), y = Math.min(a[i][1], b[j][1]); if (x < y) r.push([x, y]); if (a[i][1] < b[j][1]) i++; else j++; } return r; }`,
} satisfies Ejercicio;
