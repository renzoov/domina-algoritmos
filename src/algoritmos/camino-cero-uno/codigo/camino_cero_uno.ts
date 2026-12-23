// @mostrar
function romper(mapa: string[]): number {
  const filas = mapa.length, columnas = mapa[0].length;
  const rotos = mapa.map(() => new Array(columnas).fill(Infinity));
  rotos[0][0] = 0;
  // Sin cola de dos puntas: una lista para este costo y otra para el siguiente
  let ahora = [[0, 0]], despues: number[][] = [];
  while (ahora.length) {
    while (ahora.length) {
      const [f, c] = ahora.pop()!;
      for (const [x, y] of [[f - 1, c], [f + 1, c], [f, c - 1], [f, c + 1]]) {
        if (mapa[x]?.[y] === undefined) continue; // fuera del mapa
        const muro = mapa[x][y] === '#' ? 1 : 0;
        if (rotos[f][c] + muro < rotos[x][y]) {
          rotos[x][y] = rotos[f][c] + muro;
          (muro ? despues : ahora).push([x, y]); // gratis: ahora; cuesta 1: después
        }
      }
    }
    [ahora, despues] = [despues, []];
  }
  return rotos[filas - 1][columnas - 1];
}
// @fin

const m = ['..#..#', '#.#.#.', '####..', '..#.##', '#...#.'];
console.log(romper(m));

export {};
