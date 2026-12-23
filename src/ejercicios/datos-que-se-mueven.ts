import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'movidos', plantilla: 'def movidos(acciones):\n    # Arreglo: "final" agrega al final, "principio" agrega al principio, "primero" quita el primero y "ultimo" quita el último. Cuenta cuántos datos cambian de casilla\n    return 0\n' },
    javascript: { funcion: 'movidos', plantilla: 'function movidos(acciones) {\n  // Arreglo: "final" agrega al final, "principio" agrega al principio, "primero" quita el primero y "ultimo" quita el último. Cuenta cuántos datos cambian de casilla\n  return 0;\n}\n' },
    typescript: { funcion: 'movidos', plantilla: 'function movidos(acciones: string[]): number {\n  // Arreglo: "final" agrega al final, "principio" agrega al principio, "primero" quita el primero y "ultimo" quita el último. Cuenta cuántos datos cambian de casilla\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Al principio cuesta más cada vez", argumentos: [["principio", "principio", "principio"]], espera: 3 },
    { nombre: "Por el final es gratis", argumentos: [["final", "final", "ultimo"]], espera: 0 },
    { nombre: "Quitar el primero", argumentos: [["final", "final", "final", "primero"]], espera: 2 },
    { nombre: "Quitar de un arreglo vacío", argumentos: [["primero", "ultimo", "final", "principio"]], espera: 1 },
    { nombre: "Sin acciones", argumentos: [[]], espera: 0 },
  ],
  solucion: `function movidos(as) { let n = 0, t = 0; for (const a of as) { if (a === 'final') n++; else if (a === 'principio') t += n++; else if (n) { n--; if (a === 'primero') t += n; } } return t; }`,
} satisfies Ejercicio;
