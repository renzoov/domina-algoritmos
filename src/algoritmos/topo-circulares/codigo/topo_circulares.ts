// @mostrar
function ciclo(red: number[][]): number[] {
  const enMarcha: number[] = [], terminados = new Set<number>(); // enMarcha es el camino actual
  const baja = (nodo: number): number[] => {
    enMarcha.push(nodo);
    for (const v of red[nodo]) {
      const donde = enMarcha.indexOf(v);
      if (donde >= 0) return enMarcha.slice(donde); // el ciclo: desde v hasta aquí
      if (terminados.has(v)) continue;
      const c = baja(v);
      if (c.length) return c;
    }
    enMarcha.pop();
    terminados.add(nodo);
    return [];
  };
  for (const n of red.keys()) {
    const c = terminados.has(n) ? [] : baja(n);
    if (c.length) return c;
  }
  return []; // no hay ninguno
}
// @fin

const g = [[2], [2, 3], [4], [2], [3, 5], []];
console.log(ciclo(g).join(' '));

export {};
