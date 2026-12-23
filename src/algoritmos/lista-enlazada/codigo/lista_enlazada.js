// @mostrar
class Nodo {
  constructor(valor, siguiente = null) {
    this.valor = valor;
    this.siguiente = siguiente;
  }
}

class Lista {
  inicio = null;

  agregarAlPrincipio(valor) {
    this.inicio = new Nodo(valor, this.inicio);
  }

  posicion(valor) {
    let i = 0;
    for (let nodo = this.inicio; nodo !== null; nodo = nodo.siguiente) {
      if (nodo.valor === valor) return i;
      i++;
    }
    return -1;
  }

  valores() {
    const vistos = [];
    for (let nodo = this.inicio; nodo !== null; nodo = nodo.siguiente) {
      vistos.push(nodo.valor);
    }
    return vistos;
  }
}
// @fin

const lista = new Lista();
for (const n of [9, 3, 7]) lista.agregarAlPrincipio(n);
console.log(lista.valores().join(' '));
console.log(lista.posicion(9), lista.posicion(4));
