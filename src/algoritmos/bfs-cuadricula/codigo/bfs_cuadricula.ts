// @mostrar
function pasos(mapa: string[]): number {
  const filas = mapa.length, columnas = mapa[0].length;
  const dist = Array.from({ length: filas }, () => new Array(columnas).fill(-1)); // -1: sin visitar
  dist[0][0] = 0;
  const cola = [[0, 0]];
  for (let i = 0; i < cola.length; i++) {
    const [f, c] = cola[i];
    for (const [x, y] of [[f - 1, c], [f + 1, c], [f, c - 1], [f, c + 1]]) {
      const dentro = x >= 0 && x < filas && y >= 0 && y < columnas;
      if (dentro && mapa[x][y] !== '#' && dist[x][y] === -1) {
        dist[x][y] = dist[f][c] + 1;
        cola.push([x, y]);
      }
    }
  }
  return dist[filas - 1][columnas - 1];
}
// @fin

const m = ['..#...', '.#..#.', '...#..', '.#.#..', '...#..'];
console.log(pasos(m));

export {};
