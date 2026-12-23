// @mostrar
function distancias(n: number, aristas: number[][], inicio: number): number[] {
  const dist: number[] = new Array(n).fill(Infinity);
  dist[inicio] = 0;
  for (let ronda = 0; ronda < n; ronda++) {
    let cambia = false;
    for (const [a, b, peso] of aristas) {
      if (dist[a] + peso < dist[b]) {
        dist[b] = dist[a] + peso;
        cambia = true;
      }
    }
    if (!cambia) return dist; // una ronda sin mejoras: terminado
  }
  return []; // mejora en la ronda n: hay un ciclo negativo
}
// @fin

const a = [[1, 3, 2], [2, 1, -3], [0, 1, 4], [0, 2, 5]];
console.log(distancias(4, a, 0).join(' '));

export {};
