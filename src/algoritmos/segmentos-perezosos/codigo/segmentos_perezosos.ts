// @mostrar
class ArbolPerezoso {
  n: number;
  t: number[]; // sumas, ya al día
  pend: number[]; // lo que falta pasar a los hijos

  constructor(xs: number[]) {
    this.n = xs.length;
    this.t = new Array(4 * this.n).fill(0);
    this.pend = new Array(4 * this.n).fill(0);
    xs.forEach((v, p) => this.agrega(p, p, v));
  }

  aplica(i: number, largo: number, d: number): void {
    this.t[i] += d * largo;
    this.pend[i] += d;
  }

  baja(i: number, x: number, m: number, y: number): void { // repartir lo pendiente
    this.aplica(2 * i, m - x + 1, this.pend[i]);
    this.aplica(2 * i + 1, y - m, this.pend[i]);
    this.pend[i] = 0;
  }

  agrega(a: number, b: number, d: number, i = 1, x = 0, y = this.n - 1): void {
    if (y < a || b < x) return;
    if (a <= x && y <= b) { // dentro del todo: apuntar y parar
      this.aplica(i, y - x + 1, d);
      return;
    }
    const m = (x + y) >> 1;
    this.baja(i, x, m, y);
    this.agrega(a, b, d, 2 * i, x, m);
    this.agrega(a, b, d, 2 * i + 1, m + 1, y);
    this.t[i] = this.t[2 * i] + this.t[2 * i + 1];
  }

  suma(a: number, b: number, i = 1, x = 0, y = this.n - 1): number {
    if (y < a || b < x) return 0;
    if (a <= x && y <= b) return this.t[i];
    const m = (x + y) >> 1;
    this.baja(i, x, m, y); // antes de mirar a los hijos
    return this.suma(a, b, 2 * i, x, m) + this.suma(a, b, 2 * i + 1, m + 1, y);
  }
}
// @fin

const t = new ArbolPerezoso([3, 1, 4, 1, 5, 9, 2, 6]);
t.agrega(0, 3, 10);
console.log(t.suma(2, 5));
t.agrega(2, 7, 1);
console.log(t.suma(0, 7));

export {};
