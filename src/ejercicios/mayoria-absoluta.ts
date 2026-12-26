import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'mayoria', plantilla: 'def mayoria(votos):\n    # ¿Quién tiene MÁS de la mitad de los votos? Si no lo tiene nadie, null\n    return "?"\n' },
    javascript: { funcion: 'mayoria', plantilla: 'function mayoria(votos) {\n  // ¿Quién tiene MÁS de la mitad de los votos? Si no lo tiene nadie, null\n  return "?";\n}\n' },
    typescript: { funcion: 'mayoria', plantilla: 'function mayoria(votos: string[]): string | null {\n  // ¿Quién tiene MÁS de la mitad de los votos? Si no lo tiene nadie, null\n  return "?";\n}\n' },
  },
  pruebas: [
    { nombre: "Hay mayoría", argumentos: [["ana", "eva", "ana", "ana", "luis"]], espera: "ana" },
    { nombre: "Justo la mitad", argumentos: [["ana", "eva", "ana", "eva"]], espera: null },
    { nombre: "Al final", argumentos: [["b", "c", "a", "a", "a"]], espera: "a" },
    { nombre: "Uno solo", argumentos: [["z"]], espera: "z" },
    { nombre: "Sin votos", argumentos: [[]], espera: null },
  ],
  solucion: `function mayoria(vs) { let c = null, n = 0; for (const v of vs) { if (!n) c = v; n += v === c ? 1 : -1; } return vs.filter((v) => v === c).length * 2 > vs.length ? c : null; }`,
} satisfies Ejercicio;
