import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cabe', plantilla: 'def cabe(que, n):\n    # Lo que se prueba es "parejas", "subconjuntos" u "ordenes", con n cosas. ¿Son 100 millones de opciones o menos?\n    return False\n' },
    javascript: { funcion: 'cabe', plantilla: 'function cabe(que, n) {\n  // Lo que se prueba es "parejas", "subconjuntos" u "ordenes", con n cosas. ¿Son 100 millones de opciones o menos?\n  return false;\n}\n' },
    typescript: { funcion: 'cabe', plantilla: 'function cabe(que: string, n: number): boolean {\n  // Lo que se prueba es "parejas", "subconjuntos" u "ordenes", con n cosas. ¿Son 100 millones de opciones o menos?\n  return false;\n}\n' },
  },
  pruebas: [
    { nombre: "Mil cosas, por parejas", argumentos: ["parejas", 1000], espera: true },
    { nombre: "Cien mil, por parejas", argumentos: ["parejas", 100000], espera: false },
    { nombre: "Subconjuntos de 26", argumentos: ["subconjuntos", 26], espera: true },
    { nombre: "Subconjuntos de 27", argumentos: ["subconjuntos", 27], espera: false },
    { nombre: "Órdenes de 11", argumentos: ["ordenes", 11], espera: true },
    { nombre: "Órdenes de 12", argumentos: ["ordenes", 12], espera: false },
  ],
  solucion: `function cabe(q, n) { let p = 1; if (q === 'parejas') p = (n * (n - 1)) / 2; else if (q === 'subconjuntos') p = 2 ** n; else for (let i = 2; i <= n; i++) p *= i; return p <= 1e8; }`,
} satisfies Ejercicio;
