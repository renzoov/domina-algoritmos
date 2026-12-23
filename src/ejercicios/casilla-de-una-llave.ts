import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'casilla', plantilla: 'def casilla(llave, casillas):\n    # Suma el puesto de cada letra (a = 1, b = 2…) y devuelve el resto al dividir por casillas\n    return 0\n' },
    javascript: { funcion: 'casilla', plantilla: 'function casilla(llave, casillas) {\n  // Suma el puesto de cada letra (a = 1, b = 2…) y devuelve el resto al dividir por casillas\n  return 0;\n}\n' },
    typescript: { funcion: 'casilla', plantilla: 'function casilla(llave: string, casillas: number): number {\n  // Suma el puesto de cada letra (a = 1, b = 2…) y devuelve el resto al dividir por casillas\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "uva", argumentos: ["uva", 7], espera: 2 },
    { nombre: "Otra cantidad de casillas", argumentos: ["uva", 10], espera: 4 },
    { nombre: "Las mismas letras chocan", argumentos: ["avu", 7], espera: 2 },
    { nombre: "Una letra", argumentos: ["z", 5], espera: 1 },
    { nombre: "Llave vacía", argumentos: ["", 7], espera: 0 },
  ],
  solucion: `function casilla(t, m) { let s = 0; for (const c of t) s += c.charCodeAt(0) - 96; return s % m; }`,
} satisfies Ejercicio;
