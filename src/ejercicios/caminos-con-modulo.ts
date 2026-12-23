import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'caminos', plantilla: 'def caminos(filas, columnas):\n    # Vas de la esquina de arriba a la izquierda a la de abajo a la derecha, solo hacia la derecha o hacia abajo. ¿Cuántos caminos hay? Da el resto entre 1000003, que es primo\n    return -1\n' },
    javascript: { funcion: 'caminos', plantilla: 'function caminos(filas, columnas) {\n  // Vas de la esquina de arriba a la izquierda a la de abajo a la derecha, solo hacia la derecha o hacia abajo. ¿Cuántos caminos hay? Da el resto entre 1000003, que es primo\n  return -1;\n}\n' },
    typescript: { funcion: 'caminos', plantilla: 'function caminos(filas: number, columnas: number): number {\n  // Vas de la esquina de arriba a la izquierda a la de abajo a la derecha, solo hacia la derecha o hacia abajo. ¿Cuántos caminos hay? Da el resto entre 1000003, que es primo\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Tres por cuatro", argumentos: [3, 4], espera: 10 },
    { nombre: "Una fila", argumentos: [1, 9], espera: 1 },
    { nombre: "Diez por diez", argumentos: [10, 10], espera: 48620 },
    { nombre: "Enorme", argumentos: [100000, 100000], espera: 778695 },
  ],
  solucion: `function caminos(f, c) { const M = 1000003, n = f + c - 2, F = [1]; for (let i = 1; i <= n; i++) F[i] = F[i - 1] * i % M; const inv = (b) => { let r = 1; for (let e = M - 2; e > 0; e = Math.floor(e / 2)) { if (e % 2) r = r * b % M; b = b * b % M; } return r; }; return F[n] * inv(F[f - 1]) % M * inv(F[c - 1]) % M; }`,
} satisfies Ejercicio;
