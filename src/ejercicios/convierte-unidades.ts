import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'convierte', plantilla: 'def convierte(reglas, de, a):\n    # Cada regla [x, y, k] dice que 1 x son k y. ¿Cuántos «a» son 1 «de»? Las reglas también sirven al revés. Si no se puede saber, -1\n    return 0\n' },
    javascript: { funcion: 'convierte', plantilla: 'function convierte(reglas, de, a) {\n  // Cada regla [x, y, k] dice que 1 x son k y. ¿Cuántos «a» son 1 «de»? Las reglas también sirven al revés. Si no se puede saber, -1\n  return 0;\n}\n' },
    typescript: { funcion: 'convierte', plantilla: 'function convierte(reglas: [string, string, number][], de: string, a: string): number {\n  // Cada regla [x, y, k] dice que 1 x son k y. ¿Cuántos «a» son 1 «de»? Las reglas también sirven al revés. Si no se puede saber, -1\n  return 0;\n}\n' },
  },
  pruebas: [
    { nombre: "En cadena", argumentos: [[["km", "m", 1000], ["m", "cm", 100]], "km", "cm"], espera: 100000 },
    { nombre: "Al revés", argumentos: [[["docena", "huevo", 12], ["caja", "huevo", 24]], "caja", "docena"], espera: 2 },
    { nombre: "Sin relación", argumentos: [[["km", "m", 1000], ["dia", "hora", 24]], "km", "hora"], espera: -1 },
    { nombre: "La misma", argumentos: [[["km", "m", 1000]], "m", "m"], espera: 1 },
    { nombre: "Menos de uno", argumentos: [[["hora", "cuarto", 4]], "cuarto", "hora"], espera: 0.25 },
    { nombre: "No aparece", argumentos: [[["km", "m", 1000]], "legua", "legua"], espera: -1 },
  ],
  solucion: `function convierte(rs, de, a) { const g = {}; for (const [x, y, k] of rs) { (g[x] = g[x] || []).push([y, k, 1]); (g[y] = g[y] || []).push([x, 1, k]); } if (!g[de] || !g[a]) return -1; const v = new Set([de]), q = [[de, 1]]; for (const [u, n] of q) { if (u === a) return n; for (const [w, m, d] of g[u]) if (!v.has(w)) { v.add(w); q.push([w, n * m / d]); } } return -1; }`,
} satisfies Ejercicio;
