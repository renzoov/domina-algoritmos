import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'expulsa_por_peso', plantilla: 'def expulsa_por_peso(cabe, pedidos):\n    # Cada pedido es [archivo, peso]. Una caché LRU en la que los pesos no pueden sumar más de «cabe»: salen los que hagan falta, el que lleva más sin usarse primero. Un archivo que pesa más que la caché no se guarda ni expulsa a nadie. ¿Quiénes salen, en orden?\n    return None\n' },
    javascript: { funcion: 'expulsaPorPeso', plantilla: 'function expulsaPorPeso(cabe, pedidos) {\n  // Cada pedido es [archivo, peso]. Una caché LRU en la que los pesos no pueden sumar más de «cabe»: salen los que hagan falta, el que lleva más sin usarse primero. Un archivo que pesa más que la caché no se guarda ni expulsa a nadie. ¿Quiénes salen, en orden?\n  return null;\n}\n' },
    typescript: { funcion: 'expulsaPorPeso', plantilla: 'function expulsaPorPeso(cabe: number, pedidos: [string, number][]): string[] {\n  // Cada pedido es [archivo, peso]. Una caché LRU en la que los pesos no pueden sumar más de «cabe»: salen los que hagan falta, el que lleva más sin usarse primero. Un archivo que pesa más que la caché no se guarda ni expulsa a nadie. ¿Quiénes salen, en orden?\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Salen dos", argumentos: [10, [["a", 4], ["b", 4], ["c", 9]]], espera: ["a", "b"] },
    { nombre: "Usar salva", argumentos: [10, [["a", 4], ["b", 4], ["a", 4], ["c", 5]]], espera: ["b"] },
    { nombre: "Demasiado grande", argumentos: [10, [["a", 4], ["z", 11]]], espera: [] },
    { nombre: "Caben todos", argumentos: [10, [["a", 4], ["b", 6]]], espera: [] },
    { nombre: "Sale y vuelve", argumentos: [5, [["a", 3], ["b", 3], ["a", 3]]], espera: ["a", "b"] },
  ],
  solucion: `function expulsaPorPeso(cabe, ps) { const m = new Map(), s = []; let t = 0; for (const [k, p] of ps) { if (p > cabe) continue; if (m.has(k)) { m.delete(k); m.set(k, p); continue; } while (t + p > cabe) { const v = m.keys().next().value; t -= m.get(v); m.delete(v); s.push(v); } m.set(k, p); t += p; } return s; }`,
} satisfies Ejercicio;
