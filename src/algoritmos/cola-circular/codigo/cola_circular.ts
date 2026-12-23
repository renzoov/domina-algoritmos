// @mostrar
class Cola {
  private datos: (number | null)[];
  private frente = 0;
  cantidad = 0;

  constructor(capacidad: number) {
    this.datos = Array(capacidad).fill(null);
  }

  meter(valor: number): boolean {
    if (this.cantidad === this.datos.length) return false; // está llena
    const libre = (this.frente + this.cantidad) % this.datos.length;
    this.datos[libre] = valor;
    this.cantidad++;
    return true;
  }

  sacar(): number {
    if (this.cantidad === 0) throw new Error('la cola está vacía');
    const valor = this.datos[this.frente]!;
    this.datos[this.frente] = null;
    this.frente = (this.frente + 1) % this.datos.length;
    this.cantidad--;
    return valor;
  }
}
// @fin

const cola = new Cola(3);
for (const n of [7, 3, 9]) cola.meter(n);
console.log(cola.sacar());
cola.meter(5);
while (cola.cantidad > 0) console.log(cola.sacar());

export {};
