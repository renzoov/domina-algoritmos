import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'quita_cifras', plantilla: 'def quita_cifras(numero, k):\n    # Quita k cifras para que el número quede lo más pequeño posible. Sin ceros a la izquierda; si no queda nada, "0"\n    return "?"\n' },
    javascript: { funcion: 'quitaCifras', plantilla: 'function quitaCifras(numero, k) {\n  // Quita k cifras para que el número quede lo más pequeño posible. Sin ceros a la izquierda; si no queda nada, "0"\n  return "?";\n}\n' },
    typescript: { funcion: 'quitaCifras', plantilla: 'function quitaCifras(numero: string, k: number): string {\n  // Quita k cifras para que el número quede lo más pequeño posible. Sin ceros a la izquierda; si no queda nada, "0"\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Tres", argumentos: ["1432219", 3], espera: "1219" },
    { nombre: "Deja ceros delante", argumentos: ["10200", 1], espera: "200" },
    { nombre: "Todas", argumentos: ["10", 2], espera: "0" },
    { nombre: "Ya sube", argumentos: ["12345", 2], espera: "123" },
    { nombre: "Ninguna", argumentos: ["907", 0], espera: "907" },
  ],
  solucion: `function quitaCifras(n, k) { const p = []; for (const c of n) { while (k && p.length && p[p.length - 1] > c) { p.pop(); k--; } p.push(c); } const r = p.slice(0, p.length - k).join('').replace(/^0+/, ''); return r || '0'; }`,
} satisfies Ejercicio;
