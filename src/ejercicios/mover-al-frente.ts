import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'costo', plantilla: 'def costo(lista, pedidos):\n    # Encontrar algo cuesta su posición, contando desde 1. Después se mueve al frente. ¿Cuánto cuestan en total los pedidos? Todos están en la lista\n    return 0\n' },
    javascript: { funcion: 'costo', plantilla: 'function costo(lista, pedidos) {\n  // Encontrar algo cuesta su posición, contando desde 1. Después se mueve al frente. ¿Cuánto cuestan en total los pedidos? Todos están en la lista\n  return 0;\n}\n' },
    typescript: { funcion: 'costo', plantilla: 'function costo(lista: string[], pedidos: string[]): number {\n  // Encontrar algo cuesta su posición, contando desde 1. Después se mueve al frente. ¿Cuánto cuestan en total los pedidos? Todos están en la lista\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "Se repite uno", argumentos: [["a", "b", "c", "d"], ["d", "d", "d"]], espera: 6 },
    { nombre: "Dos que se turnan", argumentos: [["a", "b", "c"], ["c", "b", "c", "b"]], espera: 10 },
    { nombre: "El primero", argumentos: [["a", "b"], ["a"]], espera: 1 },
    { nombre: "Ningún pedido", argumentos: [["a"], []], espera: 0 },
  ],
  solucion: `function costo(l, ps) { let c = 0; for (const p of ps) { const i = l.indexOf(p); c += i + 1; l.splice(i, 1); l.unshift(p); } return c; }`,
} satisfies Ejercicio;
