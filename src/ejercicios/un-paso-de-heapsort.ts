import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'paso', plantilla: 'def paso(datos, n):\n    # Las primeras n posiciones son un montículo de máximos; el resto ya está en su sitio. Cambia la raíz por la última del montículo y hunde. Devuelve el arreglo\n    return datos\n' },
    javascript: { funcion: 'paso', plantilla: 'function paso(datos, n) {\n  // Las primeras n posiciones son un montículo de máximos; el resto ya está en su sitio. Cambia la raíz por la última del montículo y hunde. Devuelve el arreglo\n  return datos;\n}\n' },
    typescript: { funcion: 'paso', plantilla: 'function paso(datos: number[], n: number): number[] {\n  // Las primeras n posiciones son un montículo de máximos; el resto ya está en su sitio. Cambia la raíz por la última del montículo y hunde. Devuelve el arreglo\n  return datos;\n}\n' },
  },
  pruebas: [
    { nombre: "Primer paso", argumentos: [[9, 7, 8, 5, 1, 3], 6], espera: [8, 7, 3, 5, 1, 9] },
    { nombre: "Con dos ya listos", argumentos: [[7, 5, 3, 1, 8, 9], 4], espera: [5, 1, 3, 7, 8, 9] },
    { nombre: "Quedan dos", argumentos: [[3, 1, 5], 2], espera: [1, 3, 5] },
    { nombre: "Queda uno", argumentos: [[1, 3], 1], espera: [1, 3] },
  ],
  solucion: `function paso(d, n) { n--; [d[0], d[n]] = [d[n], d[0]]; let i = 0; for (;;) { let h = 2 * i + 1; if (h >= n) break; if (h + 1 < n && d[h + 1] > d[h]) h++; if (d[i] >= d[h]) break; [d[i], d[h]] = [d[h], d[i]]; i = h; } return d; }`,
} satisfies Ejercicio;
