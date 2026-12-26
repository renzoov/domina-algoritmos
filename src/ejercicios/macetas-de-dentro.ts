import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'macetas', plantilla: 'def macetas(figura):\n    # Los vértices son enteros y van en orden. ¿Cuántos puntos de coordenadas enteras quedan DENTRO, sin contar los del borde? El teorema de Pick dice: área = dentro + borde / 2 − 1\n    return -1\n' },
    javascript: { funcion: 'macetas', plantilla: 'function macetas(figura) {\n  // Los vértices son enteros y van en orden. ¿Cuántos puntos de coordenadas enteras quedan DENTRO, sin contar los del borde? El teorema de Pick dice: área = dentro + borde / 2 − 1\n  return -1;\n}\n' },
    typescript: { funcion: 'macetas', plantilla: 'function macetas(figura: [number, number][]): number {\n  // Los vértices son enteros y van en orden. ¿Cuántos puntos de coordenadas enteras quedan DENTRO, sin contar los del borde? El teorema de Pick dice: área = dentro + borde / 2 − 1\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuadrado de 3", argumentos: [[[0, 0], [3, 0], [3, 3], [0, 3]]], espera: 4 },
    { nombre: "Triángulo", argumentos: [[[0, 0], [4, 0], [0, 4]]], espera: 3 },
    { nombre: "Muy estrecho", argumentos: [[[0, 0], [1, 0], [1, 1]]], espera: 0 },
    { nombre: "Enorme", argumentos: [[[0, 0], [100000, 0], [100000, 100000], [0, 100000]]], espera: 9999800001 },
  ],
  solucion: `function macetas(f) { const g = (a, b) => (b ? g(b, a % b) : a); let d = 0, b = 0, a = f[f.length - 1]; for (const p of f) { d += a[0] * p[1] - a[1] * p[0]; b += g(Math.abs(a[0] - p[0]), Math.abs(a[1] - p[1])); a = p; } return (Math.abs(d) - b) / 2 + 1; }`,
} satisfies Ejercicio;
