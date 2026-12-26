// @mostrar
function prepara(n: number, calles: [number, number, number][]): number[][] { // una vez, con calma
  const d: number[][] = Array.from({ length: n }, () => Array(n).fill(Infinity));
  for (const [a, b, km] of calles) d[a][b] = d[b][a] = km;
  for (let v = 0; v < n; v++) { // quita los cruces, del menos al más importante
    for (let a = v + 1; a < n; a++) {
      for (let b = v + 1; b < n; b++) d[a][b] = Math.min(d[a][b], d[a][v] + d[v][b]); // y deja un atajo
    }
  }
  return d;
}

function sube(d: number[][], desde: number): Map<number, number> { // siempre a cruces más importantes
  const km = new Map([[desde, 0]]);
  for (let v = desde; v < d.length; v++) {
    if (!km.has(v)) continue;
    for (let w = v + 1; w < d.length; w++) {
      if (d[v][w] < Infinity) km.set(w, Math.min(km.get(w) ?? Infinity, km.get(v)! + d[v][w]));
    }
  }
  return km;
}
// @fin

const d = prepara(10, [[0, 5, 2], [5, 1, 3], [1, 7, 2], [7, 2, 4], [2, 8, 1], [8, 3, 3],
  [3, 6, 2], [6, 4, 1], [5, 6, 9], [4, 9, 2], [9, 0, 5], [7, 8, 4]]);
const a = sube(d, 0), b = sube(d, 3);
console.log(Math.min(...[...a].filter(([v]) => b.has(v)).map(([v, km]) => km + b.get(v)!))); // el mejor encuentro
console.log(a.size, b.size);

export {};
