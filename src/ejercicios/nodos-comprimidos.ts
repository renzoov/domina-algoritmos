import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'nodos', plantilla: 'def nodos(palabras):\n    # En un trie comprimido, un nodo con un solo hijo y que no termina palabra se une con él. ¿Cuántos nodos quedan, sin contar la raíz?\n    return 0\n' },
    javascript: { funcion: 'nodos', plantilla: 'function nodos(palabras) {\n  // En un trie comprimido, un nodo con un solo hijo y que no termina palabra se une con él. ¿Cuántos nodos quedan, sin contar la raíz?\n  return 0;\n}\n' },
    typescript: { funcion: 'nodos', plantilla: 'function nodos(palabras: string[]): number {\n  // En un trie comprimido, un nodo con un solo hijo y que no termina palabra se une con él. ¿Cuántos nodos quedan, sin contar la raíz?\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Cinco palabras", argumentos: [["casa", "casados", "camino", "sol", "soldado"]], espera: 6 },
    { nombre: "Una palabra", argumentos: [["murcielago"]], espera: 1 },
    { nombre: "Una dentro de otra", argumentos: [["sol", "soldado"]], espera: 2 },
    { nombre: "Se separan al principio", argumentos: [["uno", "dos"]], espera: 2 },
    { nombre: "Ninguna", argumentos: [[]], espera: 0 },
  ],
  solucion: `function nodos(ps) { const R = { h: {}, f: false }; for (const p of ps) { let n = R; for (const c of p) n = n.h[c] ??= { h: {}, f: false }; n.f = true; } let k = 0; const v = (n) => { for (const h of Object.values(n.h)) { if (h.f || Object.keys(h.h).length !== 1) k++; v(h); } }; v(R); return k; }`,
} satisfies Ejercicio;
