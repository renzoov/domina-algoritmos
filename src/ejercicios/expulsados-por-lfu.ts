import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'expulsados', plantilla: 'def expulsados(cabe, pedidos):\n    # Una caché LFU. Si no cabe, sale el menos usado; si empatan, el que lleva más tiempo sin pedirse. Al salir se olvidan sus usos. ¿Quiénes van saliendo?\n    return []\n' },
    javascript: { funcion: 'expulsados', plantilla: 'function expulsados(cabe, pedidos) {\n  // Una caché LFU. Si no cabe, sale el menos usado; si empatan, el que lleva más tiempo sin pedirse. Al salir se olvidan sus usos. ¿Quiénes van saliendo?\n  return [];\n}\n' },
    typescript: { funcion: 'expulsados', plantilla: 'function expulsados(cabe: number, pedidos: number[]): number[] {\n  // Una caché LFU. Si no cabe, sale el menos usado; si empatan, el que lleva más tiempo sin pedirse. Al salir se olvidan sus usos. ¿Quiénes van saliendo?\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "El popular se queda", argumentos: [2, [1, 1, 2, 3, 1]], espera: [2] },
    { nombre: "Empate", argumentos: [2, [1, 2, 3]], espera: [1] },
    { nombre: "Se olvidan los usos", argumentos: [2, [1, 1, 2, 3, 2, 3]], espera: [2, 3, 2] },
    { nombre: "Caben todos", argumentos: [3, [1, 2, 3, 1]], espera: [] },
  ],
  solucion: `function expulsados(k, ps) { const m = new Map(), r = []; ps.forEach((p, t) => { const h = m.get(p); if (h) { h[0]++; h[1] = t; return; } if (m.size === k) { const v = [...m].sort((a, b) => a[1][0] - b[1][0] || a[1][1] - b[1][1])[0][0]; m.delete(v); r.push(v); } m.set(p, [1, t]); }); return r; }`,
} satisfies Ejercicio;
