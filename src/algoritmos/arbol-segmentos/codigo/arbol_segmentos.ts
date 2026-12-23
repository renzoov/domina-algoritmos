// @mostrar
class ArbolSuma {
  n: number;
  t: number[];

  constructor(xs: number[]) {
    this.n = xs.length;
    this.t = new Array(4 * this.n).fill(0);
    this.construye(xs, 1, 0, this.n - 1);
  }

  construye(xs: number[], i: number, x: number, y: number): void { // el nodo i resume de x a y
    if (x === y) {
      this.t[i] = xs[x];
      return;
    }
    const m = (x + y) >> 1;
    this.construye(xs, 2 * i, x, m);
    this.construye(xs, 2 * i + 1, m + 1, y);
    this.t[i] = this.t[2 * i] + this.t[2 * i + 1];
  }

  suma(a: number, b: number, i = 1, x = 0, y = this.n - 1): number {
    if (y < a || b < x) return 0; // fuera del todo
    if (a <= x && y <= b) return this.t[i]; // dentro del todo
    const m = (x + y) >> 1; // a medias: bajar
    return this.suma(a, b, 2 * i, x, m) + this.suma(a, b, 2 * i + 1, m + 1, y);
  }

  cambia(p: number, v: number, i = 1, x = 0, y = this.n - 1): void {
    if (x === y) {
      this.t[i] = v;
      return;
    }
    const m = (x + y) >> 1;
    if (p <= m) this.cambia(p, v, 2 * i, x, m);
    else this.cambia(p, v, 2 * i + 1, m + 1, y);
    this.t[i] = this.t[2 * i] + this.t[2 * i + 1]; // rehacer al volver
  }
}
// @fin

const t = new ArbolSuma([3, 1, 4, 1, 5, 9, 2, 6]);
console.log(t.suma(2, 6));
t.cambia(4, 0);
console.log(t.suma(2, 6));

export {};
