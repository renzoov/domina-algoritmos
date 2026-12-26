// @mostrar
function llegaATodos(n: number, cables: [number, number, number][], origen: number): number {
  const tiempo: number[] = Array(n).fill(Infinity);
  tiempo[origen] = 0;
  const faltan = new Set(tiempo.keys());
  while (faltan.size) {
    const u = [...faltan].reduce((a, b) => (tiempo[b] < tiempo[a] ? b : a)); // el que antes lo recibe
    faltan.delete(u);
    for (const [a, b, tarda] of cables) {
      if (a === u) tiempo[b] = Math.min(tiempo[b], tiempo[u] + tarda);
    }
  }
  const peor = Math.max(...tiempo);
  return peor === Infinity ? -1 : peor; // Infinity: a alguno no le llega
}
// @fin

console.log(llegaATodos(4, [[0, 1, 1], [0, 2, 4], [1, 2, 2], [1, 3, 6], [2, 3, 1]], 0));

export {};
