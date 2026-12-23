// @mostrar
class TablaDispersa {
  t: number[][]; // t[k][i]: mínimo de 2^k desde i

  constructor(xs: number[]) {
    this.t = [xs];
    for (let w = 1; 2 * w <= xs.length; w *= 2) {
      const u = this.t[this.t.length - 1], fila: number[] = [];
      for (let i = 0; i + 2 * w <= xs.length; i++) fila.push(Math.min(u[i], u[i + w]));
      this.t.push(fila);
    }
  }

  minimo(a: number, b: number): number {
    const k = 31 - Math.clz32(b - a + 1); // la mayor potencia que cabe
    return Math.min(this.t[k][a], this.t[k][b - 2 ** k + 1]);
  }
}
// @fin

const t = new TablaDispersa([5, 2, 4, 7, 1, 3, 6]);
console.log(t.minimo(0, 3));
console.log(t.minimo(1, 6));
console.log(t.minimo(2, 3));

export {};
