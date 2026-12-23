import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'llamadas', plantilla: 'def llamadas(n):\n    # t(n) llama a t(n - 1), t(n - 2) y t(n - 3), salvo si n es 0, 1 o 2. Al pedir t(n) sin memoria, ¿cuántas llamadas hay en total, y cuántas son distintas?\n    return []\n' },
    javascript: { funcion: 'llamadas', plantilla: 'function llamadas(n) {\n  // t(n) llama a t(n - 1), t(n - 2) y t(n - 3), salvo si n es 0, 1 o 2. Al pedir t(n) sin memoria, ¿cuántas llamadas hay en total, y cuántas son distintas?\n  return [];\n}\n' },
    typescript: { funcion: 'llamadas', plantilla: 'function llamadas(n: number): number[] {\n  // t(n) llama a t(n - 1), t(n - 2) y t(n - 3), salvo si n es 0, 1 o 2. Al pedir t(n) sin memoria, ¿cuántas llamadas hay en total, y cuántas son distintas?\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Sin repetir", argumentos: [3], espera: [4, 4] },
    { nombre: "Cinco", argumentos: [5], espera: [13, 6] },
    { nombre: "Caso base", argumentos: [2], espera: [1, 1] },
    { nombre: "Veinte", argumentos: [20], espera: [128287, 21] },
  ],
  solucion: `function llamadas(n) { const v = new Set(); let t = 0; const f = (k) => { t++; v.add(k); if (k > 2) { f(k - 1); f(k - 2); f(k - 3); } }; f(n); return [t, v.size]; }`,
} satisfies Ejercicio;
