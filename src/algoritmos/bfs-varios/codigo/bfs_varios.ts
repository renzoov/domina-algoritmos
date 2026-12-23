// @mostrar
function distancias(red: number[][], origenes: number[]): number[] {
  const dist = new Array(red.length).fill(-1);
  for (const o of origenes) dist[o] = 0; // todos empiezan a distancia 0
  const cola = [...origenes]; // y todos entran en la cola
  for (let i = 0; i < cola.length; i++) {
    for (const v of red[cola[i]]) {
      if (dist[v] === -1) {
        dist[v] = dist[cola[i]] + 1;
        cola.push(v);
      }
    }
  }
  return dist;
}
// @fin

const g = [[2, 4], [4, 6], [0, 3], [2, 4, 5], [0, 1, 3], [3], [1]];
const o = [5, 6];
console.log(distancias(g, o).join(' '));

export {};
