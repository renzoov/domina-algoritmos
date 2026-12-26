// @mostrar
class PilaMin {
  xs: [number, number][] = []; // parejas: valor y mínimo hasta ahí
  poner(x: number): void {
    this.xs.push([x, Math.min(x, this.minimo())]);
  }
  quitar(): number {
    return this.xs.pop()![0];
  }
  minimo(): number {
    return this.xs.at(-1)?.[1] ?? Infinity;
  }
}

class ColaMin {
  entra = new PilaMin();
  sale = new PilaMin();
  poner(x: number): void {
    this.entra.poner(x);
  }
  quitar(): number {
    if (!this.sale.xs.length) { // se da la vuelta solo cuando hace falta
      while (this.entra.xs.length) this.sale.poner(this.entra.quitar());
    }
    return this.sale.quitar();
  }
  minimo(): number {
    return Math.min(this.entra.minimo(), this.sale.minimo());
  }
}
// @fin

const c = new ColaMin();
for (const x of [5, 3, 4]) c.poner(x);
console.log(c.minimo());
console.log(c.quitar(), c.quitar());
console.log(c.minimo());

export {};
