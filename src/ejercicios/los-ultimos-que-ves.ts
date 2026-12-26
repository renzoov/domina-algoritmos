import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'lo_que_ve', plantilla: 'def lo_que_ve(acciones, k):\n    # Acciones: ["publica", quién, texto], ["sigue", a, b], ["deja", a, b] y ["mira", quién]. Por cada «mira», los k mensajes más nuevos suyos y de quienes sigue en ese momento, del más nuevo al más viejo\n    return None\n' },
    javascript: { funcion: 'loQueVe', plantilla: 'function loQueVe(acciones, k) {\n  // Acciones: ["publica", quién, texto], ["sigue", a, b], ["deja", a, b] y ["mira", quién]. Por cada «mira», los k mensajes más nuevos suyos y de quienes sigue en ese momento, del más nuevo al más viejo\n  return null;\n}\n' },
    typescript: { funcion: 'loQueVe', plantilla: 'function loQueVe(acciones: string[][], k: number): string[][] {\n  // Acciones: ["publica", quién, texto], ["sigue", a, b], ["deja", a, b] y ["mira", quién]. Por cada «mira», los k mensajes más nuevos suyos y de quienes sigue en ese momento, del más nuevo al más viejo\n  return null;\n}\n' },
  },
  pruebas: [
    { nombre: "Sigue a una", argumentos: [[["publica", "eva", "e1"], ["publica", "ana", "a1"], ["sigue", "ana", "eva"], ["publica", "eva", "e2"], ["mira", "ana"]], 2], espera: [["e2", "a1"]] },
    { nombre: "Deja de seguir", argumentos: [[["sigue", "ana", "eva"], ["publica", "eva", "e1"], ["mira", "ana"], ["deja", "ana", "eva"], ["mira", "ana"]], 5], espera: [["e1"], []] },
    { nombre: "Seguirse no repite", argumentos: [[["sigue", "ana", "ana"], ["publica", "ana", "a1"], ["mira", "ana"]], 3], espera: [["a1"]] },
    { nombre: "Dejar a quien no sigue", argumentos: [[["deja", "x", "y"], ["mira", "x"]], 1], espera: [[]] },
  ],
  solucion: `function loQueVe(as, k) { const p = [], s = {}, r = []; for (const [o, a, b] of as) { s[a] = s[a] || new Set(); if (o === 'publica') p.unshift([a, b]); else if (o === 'sigue') s[a].add(b); else if (o === 'deja') s[a].delete(b); else r.push(p.filter((m) => m[0] === a || s[a].has(m[0])).slice(0, k).map((m) => m[1])); } return r; }`,
} satisfies Ejercicio;
