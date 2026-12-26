import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'una_de_cada_punta', plantilla: 'def una_de_cada_punta(valores, siguiente, inicio):\n    # Recoloca la lista: el primero, el último, el segundo, el penúltimo… Devuelve los valores en el nuevo orden\n    return None\n' },
    javascript: { funcion: 'unaDeCadaPunta', plantilla: 'function unaDeCadaPunta(valores, siguiente, inicio) {\n  // Recoloca la lista: el primero, el último, el segundo, el penúltimo… Devuelve los valores en el nuevo orden\n  return null;\n}\n' },
    typescript: { funcion: 'unaDeCadaPunta', plantilla: 'function unaDeCadaPunta(valores: number[], siguiente: number[], inicio: number): number[] {\n  // Recoloca la lista: el primero, el último, el segundo, el penúltimo… Devuelve los valores en el nuevo orden\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Cinco", argumentos: [[1, 2, 3, 4, 5], [1, 2, 3, 4, -1], 0], espera: [1, 5, 2, 4, 3] },
    { nombre: "Cuatro", argumentos: [[1, 2, 3, 4], [1, 2, 3, -1], 0], espera: [1, 4, 2, 3] },
    { nombre: "Repartidos por la memoria", argumentos: [[9, 7, 8], [-1, 2, 0], 1], espera: [7, 9, 8] },
    { nombre: "Uno", argumentos: [[6], [-1], 0], espera: [6] },
    { nombre: "Vacía", argumentos: [[], [], -1], espera: [] },
  ],
  solucion: `function unaDeCadaPunta(v, s, a) { const x = []; for (; a !== -1; a = s[a]) x.push(v[a]); const r = []; for (let i = 0, j = x.length - 1; i <= j; i++, j--) { r.push(x[i]); if (i < j) r.push(x[j]); } return r; }`,
} satisfies Ejercicio;
