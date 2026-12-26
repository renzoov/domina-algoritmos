import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'primera_rota', plantilla: 'def primera_rota(paginas):\n    # Un libro de cuentas de juguete. Cada página es [previo, dato, sello], y su sello tiene que ser (previo × 31 + dato × 17) % 1009. El «previo» de la primera es 0, y el de cada una es el sello de la anterior. ¿Cuál es la primera página que no cuadra? -1 si todas cuadran\n    return None\n' },
    javascript: { funcion: 'primeraRota', plantilla: 'function primeraRota(paginas) {\n  // Un libro de cuentas de juguete. Cada página es [previo, dato, sello], y su sello tiene que ser (previo × 31 + dato × 17) % 1009. El «previo» de la primera es 0, y el de cada una es el sello de la anterior. ¿Cuál es la primera página que no cuadra? -1 si todas cuadran\n  return null;\n}\n' },
    typescript: { funcion: 'primeraRota', plantilla: 'function primeraRota(paginas: number[][]): number {\n  // Un libro de cuentas de juguete. Cada página es [previo, dato, sello], y su sello tiene que ser (previo × 31 + dato × 17) % 1009. El «previo» de la primera es 0, y el de cada una es el sello de la anterior. ¿Cuál es la primera página que no cuadra? -1 si todas cuadran\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Todo en orden", argumentos: [[[0, 5, 85], [85, 8, 753]]], espera: -1 },
    { nombre: "Dato cambiado", argumentos: [[[0, 6, 85], [85, 8, 753]]], espera: 0 },
    { nombre: "Rehízo el sello, pero la siguiente no encaja", argumentos: [[[0, 6, 102], [85, 8, 753]]], espera: 1 },
    { nombre: "Vacío", argumentos: [[]], espera: -1 },
  ],
  solucion: `function primeraRota(ps) { let v = 0; for (let i = 0; i < ps.length; i++) { const [p, d, s] = ps[i]; if (p !== v || s !== (p * 31 + d * 17) % 1009) return i; v = s; } return -1; }`,
} satisfies Ejercicio;
