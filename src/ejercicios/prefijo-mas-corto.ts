import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'cambia', plantilla: 'def cambia(prefijos, palabras):\n    # Cambia cada palabra por el prefijo más corto de la lista con el que empiece. Si no hay ninguno, déjala igual\n    return palabras\n' },
    javascript: { funcion: 'cambia', plantilla: 'function cambia(prefijos, palabras) {\n  // Cambia cada palabra por el prefijo más corto de la lista con el que empiece. Si no hay ninguno, déjala igual\n  return palabras;\n}\n' },
    typescript: { funcion: 'cambia', plantilla: 'function cambia(prefijos: string[], palabras: string[]): string[] {\n  // Cambia cada palabra por el prefijo más corto de la lista con el que empiece. Si no hay ninguno, déjala igual\n  return palabras;\n}\n' },
  },
  pruebas: [
    { nombre: "Dos cambian", argumentos: [["sol", "ca"], ["soldado", "casa", "mesa"]], espera: ["sol", "ca", "mesa"] },
    { nombre: "Gana el corto", argumentos: [["casa", "cas"], ["casados"]], espera: ["cas"] },
    { nombre: "Es ella misma", argumentos: [["pan"], ["pan"]], espera: ["pan"] },
    { nombre: "Sin prefijos", argumentos: [[], ["uno", "dos"]], espera: ["uno", "dos"] },
  ],
  solucion: `function cambia(ps, ws) { const R = { h: {}, f: false }; for (const p of ps) { let n = R; for (const c of p) n = n.h[c] ??= { h: {}, f: false }; n.f = true; } return ws.map((w) => { let n = R; for (let i = 0; i < w.length; i++) { n = n.h[w[i]]; if (!n) return w; if (n.f) return w.slice(0, i + 1); } return w; }); }`,
} satisfies Ejercicio;
