import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cambia_y_repite', plantilla: 'def cambia_y_repite(texto, cambios):\n    # Puedes cambiar como mucho «cambios» letras por las que quieras. ¿Cuál es el trozo más largo de una sola letra que consigues?\n    return -1\n' },
    javascript: { funcion: 'cambiaYRepite', plantilla: 'function cambiaYRepite(texto, cambios) {\n  // Puedes cambiar como mucho «cambios» letras por las que quieras. ¿Cuál es el trozo más largo de una sola letra que consigues?\n  return -1;\n}\n' },
    typescript: { funcion: 'cambiaYRepite', plantilla: 'function cambiaYRepite(texto: string, cambios: number): number {\n  // Puedes cambiar como mucho «cambios» letras por las que quieras. ¿Cuál es el trozo más largo de una sola letra que consigues?\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Un cambio", argumentos: ["aabab", 1], espera: 4 },
    { nombre: "Dos cambios", argumentos: ["abcab", 2], espera: 4 },
    { nombre: "Sin cambios", argumentos: ["aabbb", 0], espera: 3 },
    { nombre: "Vacío", argumentos: ["", 3], espera: 0 },
    { nombre: "Sobran", argumentos: ["abc", 9], espera: 3 },
  ],
  solucion: `function cambiaYRepite(t, k) { let m = 0; for (let i = 0; i < t.length; i++) { const c = {}; let a = 0; for (let j = i; j < t.length; j++) { c[t[j]] = (c[t[j]] || 0) + 1; a = Math.max(a, c[t[j]]); if (j - i + 1 - a > k) break; m = Math.max(m, j - i + 1); } } return m; }`,
} satisfies Ejercicio;
