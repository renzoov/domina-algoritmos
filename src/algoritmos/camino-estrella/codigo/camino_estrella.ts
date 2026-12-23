// @mostrar
// El montículo de la sección 27: saca el arreglo con el primer número más pequeño
class Monticulo {
  xs: number[][] = [];

  meter(x: number[]): void {
    let i = this.xs.push(x) - 1;
    for (let p = (i - 1) >> 1; i > 0 && this.xs[i][0] < this.xs[p][0]; p = (i - 1) >> 1) {
      [this.xs[i], this.xs[p]] = [this.xs[p], this.xs[i]];
      i = p;
    }
  }

  sacar(): number[] {
    const xs = this.xs, menor = xs[0], ultimo = xs.pop()!;
    if (xs.length) xs[0] = ultimo;
    for (let i = 0; ;) {
      let m = i;
      for (const h of [2 * i + 1, 2 * i + 2]) if (h < xs.length && xs[h][0] < xs[m][0]) m = h;
      if (m === i) return menor;
      [xs[i], xs[m]] = [xs[m], xs[i]];
      i = m;
    }
  }
}

function pasos(mapa: string[]): number {
  const filas = mapa.length, columnas = mapa[0].length;
  const pista = (f: number, c: number) => (filas - 1 - f) + (columnas - 1 - c); // sin muros
  const dados = mapa.map(() => new Array(columnas).fill(Infinity)); // pasos hasta cada casilla
  dados[0][0] = 0;
  const monticulo = new Monticulo();
  monticulo.meter([pista(0, 0), 0, 0]); // [dados + pista, fila, columna]
  while (monticulo.xs.length) {
    const [total, f, c] = monticulo.sacar(), d = dados[f][c];
    if (f === filas - 1 && c === columnas - 1) return d;
    if (total > d + pista(f, c)) continue; // pareja vieja
    for (const [x, y] of [[f - 1, c], [f + 1, c], [f, c - 1], [f, c + 1]]) {
      const libre = mapa[x]?.[y] !== undefined && mapa[x][y] !== '#';
      if (libre && d + 1 < dados[x][y]) {
        dados[x][y] = d + 1;
        monticulo.meter([d + 1 + pista(x, y), x, y]);
      }
    }
  }
  return -1;
}
// @fin

const m = ['..#...', '.#..#.', '...#..', '.#.#..', '...#..'];
console.log(pasos(m));

export {};
