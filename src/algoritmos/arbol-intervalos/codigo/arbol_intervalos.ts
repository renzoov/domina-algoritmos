// @mostrar
class ArbolIntervalos {
  c: number[][]; // por inicio
  tope: number[]; // el final más tardío del subárbol

  constructor(citas: number[][]) {
    this.c = [...citas].sort((p, q) => p[0] - q[0]);
    this.tope = new Array(citas.length).fill(0);
    this.prepara(0, citas.length - 1);
  }

  prepara(x: number, y: number): number { // la raíz del tramo es el medio
    if (x > y) return -Infinity;
    const m = (x + y) >> 1;
    this.tope[m] = Math.max(this.c[m][1], this.prepara(x, m - 1), this.prepara(m + 1, y));
    return this.tope[m];
  }

  chocan(a: number, b: number, x = 0, y = this.c.length - 1): number {
    if (x > y) return 0;
    const m = (x + y) >> 1, [ini, fin] = this.c[m];
    if (this.tope[m] < a) return 0; // aquí todo acaba antes
    let n = this.chocan(a, b, x, m - 1);
    if (ini <= b) { // si no, a la derecha tampoco
      if (fin >= a) n++;
      n += this.chocan(a, b, m + 1, y);
    }
    return n;
  }
}
// @fin

const t = new ArbolIntervalos([[1, 3], [2, 8], [5, 6], [7, 12], [10, 11], [14, 15]]);
console.log(t.chocan(6, 7));
console.log(t.chocan(4, 4));
console.log(t.chocan(13, 13));

export {};
