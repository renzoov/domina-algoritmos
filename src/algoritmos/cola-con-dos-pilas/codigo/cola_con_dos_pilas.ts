// @mostrar
class Cola<T> {
  private entrada: T[] = [];
  private salida: T[] = [];

  meter(valor: T): void {
    this.entrada.push(valor);
  }

  sacar(): T | undefined {
    if (this.salida.length === 0) { // solo si está vacía
      while (this.entrada.length > 0) this.salida.push(this.entrada.pop()!);
    }
    return this.salida.pop();
  }
}
// @fin

const cola = new Cola();
for (const n of [1, 2, 3]) cola.meter(n);
console.log(cola.sacar());
cola.meter(4);
for (let i = 0; i < 3; i++) console.log(cola.sacar());

export {};
