// @mostrar
class Distancias {
  d: number[][];

  constructor(n: number, aristas: number[][]) {
    this.d = Array.from({ length: n }, (_, i) =>
      Array.from({ length: n }, (_, j) => (i === j ? 0 : Infinity)));
    const d = this.d;
    for (const [a, b, peso] of aristas) d[a][b] = Math.min(d[a][b], peso);
    for (let k = 0; k < n; k++) { // ahora también se puede pasar por k
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
          d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
        }
      }
    }
  }

  entre(a: number, b: number): number {
    return this.d[a][b];
  }
}
// @fin

const a = [[0, 1, 3], [1, 2, 2], [2, 3, 1], [0, 2, 8], [3, 0, 4]];
const t = new Distancias(4, a);
console.log(t.entre(0, 3));
console.log(t.entre(2, 1));

export {};
