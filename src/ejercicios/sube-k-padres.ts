import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'ancestro', plantilla: 'def ancestro(padres, v, k):\n    # padres[v] es el padre de v, y -1 en la raíz. Sube k veces desde v. Si te sales por arriba, devuelve -1\n    return -1\n' },
    javascript: { funcion: 'ancestro', plantilla: 'function ancestro(padres, v, k) {\n  // padres[v] es el padre de v, y -1 en la raíz. Sube k veces desde v. Si te sales por arriba, devuelve -1\n  return -1;\n}\n' },
    typescript: { funcion: 'ancestro', plantilla: 'function ancestro(padres: number[], v: number, k: number): number {\n  // padres[v] es el padre de v, y -1 en la raíz. Sube k veces desde v. Si te sales por arriba, devuelve -1\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Sube tres", argumentos: [[-1, 0, 1, 2, 3, 4], 5, 3], espera: 2 },
    { nombre: "No sube", argumentos: [[-1, 0, 1], 2, 0], espera: 2 },
    { nombre: "Hasta la raíz", argumentos: [[-1, 0, 1], 2, 2], espera: 0 },
    { nombre: "Se sale", argumentos: [[-1, 0, 1], 2, 9], espera: -1 },
    { nombre: "Con ramas", argumentos: [[-1, 0, 0, 1, 2], 4, 1], espera: 2 },
  ],
  solucion: `function ancestro(ps, v, k) { while (k-- > 0 && v !== -1) v = ps[v]; return v; }`,
} satisfies Ejercicio;
