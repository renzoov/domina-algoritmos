// @mostrar
function pasos(red: number[][], a: number, b: number): number {
  if (a === b) return 0;
  let dist = new Map([[a, 0]]), otra = new Map([[b, 0]]); // lo visto desde cada lado
  let capa = [a], capaOtra = [b];
  while (capa.length && capaOtra.length) {
    if (capa.length > capaOtra.length) { // avanza siempre la más pequeña
      [dist, otra] = [otra, dist];
      [capa, capaOtra] = [capaOtra, capa];
    }
    const nueva: number[] = [];
    for (const nodo of capa) {
      const d = dist.get(nodo)! + 1;
      for (const v of red[nodo]) {
        if (otra.has(v)) return d + otra.get(v)!; // las dos ondas se tocan
        if (!dist.has(v)) {
          dist.set(v, d);
          nueva.push(v);
        }
      }
    }
    capa = nueva;
  }
  return -1;
}
// @fin

const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
console.log(pasos(g, 5, 6));
console.log(pasos(g, 0, 5));

export {};
