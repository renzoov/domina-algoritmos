import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'compara', plantilla: 'def compara(a, b):\n    # Compara dos versiones como "1.10.2". Devuelve -1 si a va antes, 1 si va después y 0 si son iguales. Lo que falta cuenta como 0\n    return 0\n' },
    javascript: { funcion: 'compara', plantilla: 'function compara(a, b) {\n  // Compara dos versiones como "1.10.2". Devuelve -1 si a va antes, 1 si va después y 0 si son iguales. Lo que falta cuenta como 0\n  return 0;\n}\n' },
    typescript: { funcion: 'compara', plantilla: 'function compara(a: string, b: string): number {\n  // Compara dos versiones como "1.10.2". Devuelve -1 si a va antes, 1 si va después y 0 si son iguales. Lo que falta cuenta como 0\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Diez es más que nueve", argumentos: ["1.9", "1.10"], espera: -1 },
    { nombre: "Va después", argumentos: ["2.0", "1.99"], espera: 1 },
    { nombre: "Iguales", argumentos: ["3.1.4", "3.1.4"], espera: 0 },
    { nombre: "Falta un número", argumentos: ["1.2", "1.2.0"], espera: 0 },
    { nombre: "Más larga y mayor", argumentos: ["1.2.1", "1.2"], espera: 1 },
  ],
  solucion: `function compara(a, b) { const x = a.split('.').map(Number), y = b.split('.').map(Number); for (let i = 0; i < Math.max(x.length, y.length); i++) { const d = (x[i] ?? 0) - (y[i] ?? 0); if (d) return Math.sign(d); } return 0; }`,
} satisfies Ejercicio;
