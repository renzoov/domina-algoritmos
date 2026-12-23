// @mostrar
class Cola {
  constructor(capacidad) {
    this.datos = Array(capacidad).fill(null);
    this.frente = 0;
    this.cantidad = 0;
  }

  meter(valor) {
    if (this.cantidad === this.datos.length) return false; // está llena
    const libre = (this.frente + this.cantidad) % this.datos.length;
    this.datos[libre] = valor;
    this.cantidad++;
    return true;
  }

  sacar() {
    if (this.cantidad === 0) throw new Error('la cola está vacía');
    const valor = this.datos[this.frente];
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
