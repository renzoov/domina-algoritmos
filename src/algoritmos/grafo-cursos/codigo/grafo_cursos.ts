// @mostrar
function necesarios(n: number, requisitos: [number, number][]): Set<number>[] | null {
  const abre: number[][] = Array.from({ length: n }, () => []); // qué cursos abre cada uno
  const faltan: number[] = Array(n).fill(0);
  for (const [antes, despues] of requisitos) {
    abre[antes].push(despues);
    faltan[despues]++;
  }
  const previos = abre.map(() => new Set<number>()); // todo lo que hace falta para cada uno
  const listos = faltan.flatMap((f, c) => (f === 0 ? [c] : []));
  for (const c of listos) { // la lista crece mientras se recorre
    for (const d of abre[c]) {
      for (const p of previos[c]) previos[d].add(p); // hereda lo de c…
      previos[d].add(c); // …y el propio c
      if (--faltan[d] === 0) listos.push(d);
    }
  }
  return listos.length === n ? previos : null; // null: se piden en círculo
}
// @fin

const p = necesarios(5, [[0, 1], [1, 3], [0, 2], [3, 4]])!;
console.log([[0, 4], [2, 4]].map(([a, b]) => (p[b].has(a) ? 'si' : 'no')).join(' '));

export {};
