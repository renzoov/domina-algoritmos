// @mostrar
interface Nodo {
  valor: number;
  anterior: Nodo | null;
  siguiente: Nodo | null;
}

class ListaDoble {
  inicio: Nodo | null = null;
  fin: Nodo | null = null;

  agregar(valor: number): Nodo {
    const nodo: Nodo = { valor, anterior: this.fin, siguiente: null };
    if (this.fin === null) this.inicio = nodo;
    else this.fin.siguiente = nodo;
    this.fin = nodo;
    return nodo;
  }

  quitar(nodo: Nodo): void {
    if (nodo.anterior === null) this.inicio = nodo.siguiente;
    else nodo.anterior.siguiente = nodo.siguiente;
    if (nodo.siguiente === null) this.fin = nodo.anterior;
    else nodo.siguiente.anterior = nodo.anterior;
  }
}
// @fin

const lista = new ListaDoble();
lista.agregar(7);
const medio = lista.agregar(3);
lista.agregar(9);
lista.quitar(medio);
for (let nodo = lista.fin; nodo; nodo = nodo.anterior) console.log(nodo.valor);

export {};
