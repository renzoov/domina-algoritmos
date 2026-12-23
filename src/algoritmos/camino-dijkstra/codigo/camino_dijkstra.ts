// @mostrar
function distancias(red: number[][][], inicio: number): number[] {
  const dist: number[] = new Array(red.length).fill(Infinity);
  dist[inicio] = 0;
  const abiertos = new Set(red.keys());
  while (abiertos.size) {
    let nodo = -1; // el más cercano sin cerrar
    for (const x of abiertos) if (nodo < 0 || dist[x] < dist[nodo]) nodo = x;
    if (dist[nodo] === Infinity) break; // a los demás no se llega
    abiertos.delete(nodo); // su distancia ya es definitiva
    for (const [v, peso] of red[nodo]) {
      dist[v] = Math.min(dist[v], dist[nodo] + peso); // ¿mejora pasando por aquí?
    }
  }
  return dist;
}
// @fin

const g = [[[1, 7], [2, 3]], [[0, 7], [2, 2], [3, 4]], [[0, 3], [1, 2], [3, 8], [4, 9]], [[1, 4], [2, 8], [4, 2], [5, 5]], [[2, 9], [3, 2], [5, 1]], [[3, 5], [4, 1]]];
console.log(distancias(g, 0).join(' '));

export {};
