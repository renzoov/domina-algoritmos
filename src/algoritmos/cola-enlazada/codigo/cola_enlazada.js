// @mostrar
class Cola {
  frente = null;
  final = null;

  meter(valor) {
    const nuevo = { valor, siguiente: null };
    if (this.final === null) this.frente = nuevo; // estaba vacía
    else this.final.siguiente = nuevo;
    this.final = nuevo;
  }

  sacar() {
    if (this.frente === null) throw new Error('la cola está vacía');
    const valor = this.frente.valor;
    this.frente = this.frente.siguiente;
    if (this.frente === null) this.final = null; // se quedó vacía
    return valor;
  }
}
// @fin

const cola = new Cola();
cola.meter(7);
cola.meter(3);
console.log(cola.sacar());
console.log(cola.sacar());
cola.meter(9);
console.log(cola.sacar());
