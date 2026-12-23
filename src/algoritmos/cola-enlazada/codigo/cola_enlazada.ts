// @mostrar
interface Nodo {
  valor: number;
  siguiente: Nodo | null;
}

class Cola {
  private frente: Nodo | null = null;
  private final: Nodo | null = null;

  meter(valor: number): void {
    const nuevo: Nodo = { valor, siguiente: null };
    if (this.final === null) this.frente = nuevo; // estaba vacía
    else this.final.siguiente = nuevo;
    this.final = nuevo;
  }

  sacar(): number {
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

export {};
