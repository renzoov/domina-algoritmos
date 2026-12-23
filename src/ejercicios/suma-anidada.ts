import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'suma_anidada', plantilla: 'def suma_anidada(caja):\n    # Cada elemento es un número o una lista, que puede tener más listas dentro.\n    # Devuelve la suma de todos los números. Python: isinstance(x, list). JavaScript: Array.isArray(x)\n    return -1\n' },
    javascript: { funcion: 'sumaAnidada', plantilla: 'function sumaAnidada(caja) {\n  // Cada elemento es un número o una lista, que puede tener más listas dentro.\n  // Devuelve la suma de todos los números. Python: isinstance(x, list). JavaScript: Array.isArray(x)\n  return -1;\n}\n' },
    typescript: { funcion: 'sumaAnidada', plantilla: 'function sumaAnidada(caja: any[]): number {\n  // Cada elemento es un número o una lista, que puede tener más listas dentro.\n  // Devuelve la suma de todos los números. Python: isinstance(x, list). JavaScript: Array.isArray(x)\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: 'Sin listas dentro', argumentos: [[1, 2, 3]], espera: 6 },
    { nombre: 'Un nivel', argumentos: [[1, [2, 3], 4]], espera: 10 },
    { nombre: 'Muy hondo', argumentos: [[1, [2, [3, [4, [5]]]]]], espera: 15 },
    { nombre: 'Listas vacías', argumentos: [[[], [[]], 7]], espera: 7 },
    { nombre: 'Nada', argumentos: [[]], espera: 0 },
  ],
  solucion: 'function sumaAnidada(caja) { let t = 0; for (const x of caja) t += Array.isArray(x) ? sumaAnidada(x) : x; return t; }',
} satisfies Ejercicio;
