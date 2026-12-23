import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'aciertos', plantilla: 'def aciertos(cabe, vida, pedidos):\n    # Una caché LRU cuyos datos caducan. Cada pedido es [momento, llave]. Hay acierto si la llave está y hace menos de «vida» que se guardó (leerla no la renueva). Si no, se guarda ahora, y si no cabe sale la que lleva más sin pedirse\n    return []\n' },
    javascript: { funcion: 'aciertos', plantilla: 'function aciertos(cabe, vida, pedidos) {\n  // Una caché LRU cuyos datos caducan. Cada pedido es [momento, llave]. Hay acierto si la llave está y hace menos de «vida» que se guardó (leerla no la renueva). Si no, se guarda ahora, y si no cabe sale la que lleva más sin pedirse\n  return [];\n}\n' },
    typescript: { funcion: 'aciertos', plantilla: 'function aciertos(cabe: number, vida: number, pedidos: number[][]): boolean[] {\n  // Una caché LRU cuyos datos caducan. Cada pedido es [momento, llave]. Hay acierto si la llave está y hace menos de «vida» que se guardó (leerla no la renueva). Si no, se guarda ahora, y si no cabe sale la que lleva más sin pedirse\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Caduca", argumentos: [2, 10, [[0, 1], [5, 1], [12, 1], [13, 1]]], espera: [false, true, false, true] },
    { nombre: "No cabe", argumentos: [2, 100, [[0, 1], [1, 2], [2, 1], [3, 3], [4, 2], [5, 1]]], espera: [false, false, true, false, false, false] },
    { nombre: "Justo en el límite", argumentos: [1, 5, [[0, 9], [5, 9]]], espera: [false, false] },
    { nombre: "Caducada, pero no expulsa a nadie", argumentos: [2, 3, [[0, 1], [1, 2], [4, 1], [4, 2], [5, 1]]], espera: [false, false, false, false, true] },
  ],
  solucion: `function aciertos(k, vida, ps) { const m = new Map(); return ps.map(([t, x]) => { const g = m.get(x), ok = g !== undefined && t - g < vida; if (g !== undefined) m.delete(x); else if (m.size === k) m.delete(m.keys().next().value); m.set(x, ok ? g : t); return ok; }); }`,
} satisfies Ejercicio;
