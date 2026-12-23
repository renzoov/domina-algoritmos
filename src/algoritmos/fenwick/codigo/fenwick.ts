// @mostrar
class Fenwick {
  t: number[];

  constructor(xs: number[]) {
    this.t = new Array(xs.length + 1).fill(0); // la casilla 0 no se usa
    xs.forEach((x, i) => this.agrega(i + 1, x));
  }

  agrega(i: number, d: number): void { // posiciones desde 1
    for (; i < this.t.length; i += i & -i) this.t[i] += d; // el siguiente que contiene a i
  }

  primeros(i: number): number { // suma de los i primeros
    let s = 0;
    for (; i > 0; i -= i & -i) s += this.t[i]; // quitar el último 1
    return s;
  }
}
// @fin

const f = new Fenwick([3, 1, 4, 1, 5, 9, 2, 6]);
console.log(f.primeros(6));
f.agrega(3, 10);
console.log(f.primeros(6));
console.log(f.primeros(2));

export {};
