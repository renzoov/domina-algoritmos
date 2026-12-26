import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'que_paso', plantilla: 'def que_paso(a, b):\n    # Dos sucesos con su reloj vectorial: un número por máquina. a fue antes que b si ningún número de a es mayor que el de b y alguno es menor. Devuelve «antes», «despues», «a la vez» (ninguno conoce al otro) o «el mismo»\n    return None\n' },
    javascript: { funcion: 'quePaso', plantilla: 'function quePaso(a, b) {\n  // Dos sucesos con su reloj vectorial: un número por máquina. a fue antes que b si ningún número de a es mayor que el de b y alguno es menor. Devuelve «antes», «despues», «a la vez» (ninguno conoce al otro) o «el mismo»\n  return null;\n}\n' },
    typescript: { funcion: 'quePaso', plantilla: 'function quePaso(a: number[], b: number[]): string {\n  // Dos sucesos con su reloj vectorial: un número por máquina. a fue antes que b si ningún número de a es mayor que el de b y alguno es menor. Devuelve «antes», «despues», «a la vez» (ninguno conoce al otro) o «el mismo»\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Antes", argumentos: [[1, 0, 0], [2, 1, 0]], espera: "antes" },
    { nombre: "Después", argumentos: [[3, 2, 1], [3, 1, 1]], espera: "despues" },
    { nombre: "No se conocen", argumentos: [[2, 0, 0], [0, 0, 1]], espera: "a la vez" },
    { nombre: "El mismo", argumentos: [[1, 1], [1, 1]], espera: "el mismo" },
  ],
  solucion: `function quePaso(a, b) { const m = a.some((x, i) => x < b[i]), y = a.some((x, i) => x > b[i]); return m && y ? 'a la vez' : m ? 'antes' : y ? 'despues' : 'el mismo'; }`,
} satisfies Ejercicio;
