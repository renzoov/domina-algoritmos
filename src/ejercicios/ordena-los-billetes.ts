import type { Ejercicio } from './tipos';
export default {
  enPagina: {
    python: { funcion: 'viaje', plantilla: 'def viaje(billetes):\n    # Billetes de avión [desde, hasta]. El viaje empieza en LIM y usa todos una vez. Di por qué ciudades pasa. Si hay varias maneras, la primera en orden alfabético\n    return []\n' },
    javascript: { funcion: 'viaje', plantilla: 'function viaje(billetes) {\n  // Billetes de avión [desde, hasta]. El viaje empieza en LIM y usa todos una vez. Di por qué ciudades pasa. Si hay varias maneras, la primera en orden alfabético\n  return [];\n}\n' },
    typescript: { funcion: 'viaje', plantilla: 'function viaje(billetes: string[][]): string[] {\n  // Billetes de avión [desde, hasta]. El viaje empieza en LIM y usa todos una vez. Di por qué ciudades pasa. Si hay varias maneras, la primera en orden alfabético\n  return [];\n}\n' },
  },
  pruebas: [
    { nombre: "Sin dudas", argumentos: [[["BOG", "MEX"], ["LIM", "BOG"], ["MEX", "MAD"]]], espera: ["LIM", "BOG", "MEX", "MAD"] },
    { nombre: "Dos maneras", argumentos: [[["LIM", "MAD"], ["LIM", "BOG"], ["BOG", "LIM"], ["MAD", "LIM"]]], espera: ["LIM", "BOG", "LIM", "MAD", "LIM"] },
    { nombre: "La trampa", argumentos: [[["LIM", "BOG"], ["LIM", "MEX"], ["MEX", "LIM"]]], espera: ["LIM", "MEX", "LIM", "BOG"] },
    { nombre: "Un billete", argumentos: [[["LIM", "CUZ"]]], espera: ["LIM", "CUZ"] },
  ],
  solucion: `function viaje(bs) { const g = {}; for (const [a, b] of [...bs].sort((x, y) => (x[1] < y[1] ? 1 : -1))) (g[a] ??= []).push(b); const p = ['LIM'], r = []; while (p.length) { const s = g[p.at(-1)]; if (s?.length) p.push(s.pop()); else r.push(p.pop()); } return r.reverse(); }`,
} satisfies Ejercicio;
