import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mueve_ceros', plantilla: 'def mueve_ceros(lista):\n    # Lleva todos los ceros al final sin cambiar el orden de los demás.\n    # No crees otra lista: cambia esta y devuélvela\n    return lista\n' },
    javascript: { funcion: 'mueveCeros', plantilla: 'function mueveCeros(lista) {\n  // Lleva todos los ceros al final sin cambiar el orden de los demás.\n  // No crees otra lista: cambia esta y devuélvela\n  return lista;\n}\n' },
    typescript: { funcion: 'mueveCeros', plantilla: 'function mueveCeros(lista: number[]): number[] {\n  // Lleva todos los ceros al final sin cambiar el orden de los demás.\n  // No crees otra lista: cambia esta y devuélvela\n  return lista;\n}\n' },
  },
  pruebas: [
    { nombre: 'Un caso normal', argumentos: [[0, 1, 0, 3, 12]], espera: [1, 3, 12, 0, 0] },
    { nombre: 'Sin ceros', argumentos: [[4, 2]], espera: [4, 2] },
    { nombre: 'Solo ceros', argumentos: [[0, 0]], espera: [0, 0] },
    { nombre: 'Ceros al final', argumentos: [[5, 0]], espera: [5, 0] },
    { nombre: 'Lista vacía', argumentos: [[]], espera: [] },
    { nombre: 'Con negativos', argumentos: [[0, -1, 0, 2]], espera: [-1, 2, 0, 0] },
  ],
  solucion: 'function mueveCeros(lista) { let k = 0; for (let i = 0; i < lista.length; i++) if (lista[i] !== 0) { [lista[k], lista[i]] = [lista[i], lista[k]]; k++; } return lista; }',
} satisfies Ejercicio;
