import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'luces', plantilla: 'def luces(estado, pulsados):\n    # Cada bit del estado es una luz. Pulsar un interruptor cambia su luz. ¿Qué luces quedan encendidas, de menor a mayor?\n    return [-1]\n' },
    javascript: { funcion: 'luces', plantilla: 'function luces(estado, pulsados) {\n  // Cada bit del estado es una luz. Pulsar un interruptor cambia su luz. ¿Qué luces quedan encendidas, de menor a mayor?\n  return [-1];\n}\n' },
    typescript: { funcion: 'luces', plantilla: 'function luces(estado: number, pulsados: number[]): number[] {\n  // Cada bit del estado es una luz. Pulsar un interruptor cambia su luz. ¿Qué luces quedan encendidas, de menor a mayor?\n  return [-1];\n}\n' },
  },
  pruebas: [
    { nombre: "Las del dibujo", argumentos: [42, []], espera: [1, 3, 5] },
    { nombre: "Encender y apagar", argumentos: [42, [3, 0]], espera: [0, 1, 5] },
    { nombre: "Dos veces la misma", argumentos: [0, [4, 4]], espera: [] },
    { nombre: "Muchas", argumentos: [0, [2, 7, 2, 2, 0]], espera: [0, 2, 7] },
  ],
  solucion: `function luces(e, p) { for (const x of p) e ^= 1 << x; const r = []; for (let k = 0; k < 30; k++) if (e >> k & 1) r.push(k); return r; }`,
} satisfies Ejercicio;
