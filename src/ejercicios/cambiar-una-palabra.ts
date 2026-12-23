import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cambios', plantilla: 'def cambios(inicio, fin, palabras):\n    # En cada paso se cambia una sola letra, y el resultado tiene que estar en la lista. ¿Cuántos pasos hay de inicio a fin, como mínimo? Si no se puede, -1\n    return -1\n' },
    javascript: { funcion: 'cambios', plantilla: 'function cambios(inicio, fin, palabras) {\n  // En cada paso se cambia una sola letra, y el resultado tiene que estar en la lista. ¿Cuántos pasos hay de inicio a fin, como mínimo? Si no se puede, -1\n  return -1;\n}\n' },
    typescript: { funcion: 'cambios', plantilla: 'function cambios(inicio: string, fin: string, palabras: string[]): number {\n  // En cada paso se cambia una sola letra, y el resultado tiene que estar en la lista. ¿Cuántos pasos hay de inicio a fin, como mínimo? Si no se puede, -1\n  return -1;\n}\n' },
  },
  pruebas: [
    { nombre: "Cuatro cambios", argumentos: ["casa", "peso", ["cosa", "capa", "masa", "mesa", "pesa", "peso", "paso"]], espera: 4 },
    { nombre: "Un solo paso", argumentos: ["gato", "pato", ["pato"]], espera: 1 },
    { nombre: "Falta la última", argumentos: ["gato", "pata", ["pato"]], espera: -1 },
    { nombre: "Sin conexión", argumentos: ["sol", "mar", ["mar", "sal"]], espera: -1 },
  ],
  solucion: `function cambios(a, b, ps) { const q = new Set(ps), c = [[a, 0]]; q.delete(a); for (const [s, d] of c) { if (s === b) return d; for (const p of [...q]) if (p.length === s.length && [...p].filter((x, i) => x !== s[i]).length === 1) { q.delete(p); c.push([p, d + 1]); } } return -1; }`,
} satisfies Ejercicio;
