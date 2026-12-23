// @mostrar
class PilaDeMinimos {
  private datos: number[] = [];
  private minimos: number[] = [];

  poner(valor: number): void {
    this.datos.push(valor);
    const antes = this.minimos.at(-1) ?? valor;
    this.minimos.push(Math.min(valor, antes));
  }

  quitar(): number | undefined {
    this.minimos.pop();
    return this.datos.pop();
  }

  minimo(): number | undefined {
    return this.minimos.at(-1);
  }
}
// @fin

const pila = new PilaDeMinimos();
for (const n of [5, 7, 3]) pila.poner(n);
console.log(pila.minimo());
pila.quitar();
console.log(pila.minimo());

export {};
