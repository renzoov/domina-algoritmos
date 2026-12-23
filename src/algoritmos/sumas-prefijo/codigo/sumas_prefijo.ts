// @mostrar
class SumasPrefijo {
  p = [0]; // p[i]: suma de los i primeros

  constructor(xs: number[]) {
    for (const x of xs) this.p.push(this.p[this.p.length - 1] + x);
  }

  suma(a: number, b: number): number { // de a hasta b, los dos incluidos
    return this.p[b + 1] - this.p[a];
  }
}
// @fin

const s = new SumasPrefijo([3, 1, 4, 1, 5, 9, 2, 6]);
console.log(s.suma(2, 5));
console.log(s.suma(0, 7));

export {};
