// @mostrar
class Ancestros {
  prof: number[];
  arr: number[][]; // arr[k][v]: subir 2^k

  constructor(padres: number[]) { // cada padre va antes que sus hijos
    const n = padres.length;
    this.prof = [0];
    for (let v = 1; v < n; v++) this.prof[v] = this.prof[padres[v]] + 1;
    this.arr = [padres.map((p) => Math.max(p, 0))];
    for (let w = 1; w < n; w *= 2) {
      const u = this.arr[this.arr.length - 1];
      this.arr.push(u.map((p) => u[p]));
    }
  }

  sube(v: number, k: number): number {
    this.arr.forEach((salto, j) => {
      if ((k >> j) & 1) v = salto[v]; // el bit j de k es 1
    });
    return v;
  }

  comun(a: number, b: number): number {
    if (this.prof[a] < this.prof[b]) [a, b] = [b, a];
    a = this.sube(a, this.prof[a] - this.prof[b]); // 1. igualar
    if (a === b) return a;
    for (let k = this.arr.length - 1; k >= 0; k--) { // 2. subir sin llegar a juntarse
      const salto = this.arr[k];
      if (salto[a] !== salto[b]) [a, b] = [salto[a], salto[b]];
    }
    return this.arr[0][a]; // 3. el padre
  }
}
// @fin

const t = new Ancestros([-1, 0, 1, 2, 3, 4, 1, 6, 7]);
console.log(t.comun(5, 8));
console.log(t.comun(5, 3));
console.log(t.sube(5, 3));

export {};
