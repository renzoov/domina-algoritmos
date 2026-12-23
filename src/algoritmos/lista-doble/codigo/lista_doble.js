// @mostrar
class ListaDoble {
  inicio = null;
  fin = null;

  agregar(valor) {
    const nodo = { valor, anterior: this.fin, siguiente: null };
    if (this.fin === null) this.inicio = nodo;
    else this.fin.siguiente = nodo;
    this.fin = nodo;
    return nodo;
  }

  quitar(nodo) {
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
