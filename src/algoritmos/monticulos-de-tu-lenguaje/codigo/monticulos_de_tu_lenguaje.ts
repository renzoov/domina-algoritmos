// @mostrar
class Monticulo<T = number> {
  antes: (a: T, b: T) => boolean; // quién va primero
  d: T[] = [];
  constructor(antes: (a: T, b: T) => boolean) {
    this.antes = antes;
  }

  meter(x: T): void {
    const d = this.d;
    let i = d.push(x) - 1;
    for (let p; i > 0 && this.antes(x, d[(p = (i - 1) >> 1)]); i = p) d[i] = d[p];
    d[i] = x;
  }

  sacar(): T | undefined {
    const d = this.d, primero = d[0], x = d.pop()!;
    if (d.length === 0) return primero;
    let i = 0;
    for (let h = 1; h < d.length; h = 2 * i + 1) {
      if (h + 1 < d.length && this.antes(d[h + 1], d[h])) h++;
      if (!this.antes(d[h], x)) break;
      d[i] = d[h];
      i = h;
    }
    d[i] = x;
    return primero;
  }
}
// @fin

const menores = new Monticulo((a, b) => a < b), mayores = new Monticulo((a, b) => a > b);
for (const x of [5, 2, 8, 1]) {
  menores.meter(x);
  mayores.meter(x);
}
console.log(menores.sacar());
console.log(menores.sacar());
console.log(mayores.sacar());

export {};
