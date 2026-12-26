import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'es_convexa', plantilla: 'def es_convexa(figura):\n    # Los vértices de una figura, en orden (en cualquiera de los dos sentidos). ¿Es convexa, sin ningún entrante? Puede haber tres seguidos en línea\n    return None\n' },
    javascript: { funcion: 'esConvexa', plantilla: 'function esConvexa(figura) {\n  // Los vértices de una figura, en orden (en cualquiera de los dos sentidos). ¿Es convexa, sin ningún entrante? Puede haber tres seguidos en línea\n  return null;\n}\n' },
    typescript: { funcion: 'esConvexa', plantilla: 'function esConvexa(figura: [number, number][]): boolean {\n  // Los vértices de una figura, en orden (en cualquiera de los dos sentidos). ¿Es convexa, sin ningún entrante? Puede haber tres seguidos en línea\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuadrado", argumentos: [[[0, 0], [2, 0], [2, 2], [0, 2]]], espera: true },
    { nombre: "Al otro sentido", argumentos: [[[0, 0], [0, 2], [2, 2], [2, 0]]], espera: true },
    { nombre: "Punta de flecha", argumentos: [[[0, 0], [4, 0], [2, 1], [2, 5]]], espera: false },
    { nombre: "Tres en línea", argumentos: [[[0, 0], [1, 0], [2, 0], [2, 2]]], espera: true },
  ],
  solucion: `function esConvexa(f) { const n = f.length; let s = 0; for (let i = 0; i < n; i++) { const a = f[i], b = f[(i + 1) % n], c = f[(i + 2) % n], z = Math.sign((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])); if (z) { if (s && z !== s) return false; s = z; } } return true; }`,
} satisfies Ejercicio;
