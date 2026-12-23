// @mostrar
class Nodo {
  constructor(valor, siguiente = null) {
    this.valor = valor;
    this.siguiente = siguiente;
  }
}

function insertarDespues(nodo, valor) {
  nodo.siguiente = new Nodo(valor, nodo.siguiente);
}

function borrar(inicio, valor) {
  if (inicio === null) return null;
  if (inicio.valor === valor) return inicio.siguiente;
  let anterior = inicio;
  while (anterior.siguiente !== null) {
    if (anterior.siguiente.valor === valor) {
      anterior.siguiente = anterior.siguiente.siguiente;
      break;
    }
    anterior = anterior.siguiente;
  }
  return inicio;
}
// @fin

let inicio = new Nodo(7, new Nodo(3, new Nodo(9)));
insertarDespues(inicio.siguiente, 5);
inicio = borrar(inicio, 7);
for (let nodo = inicio; nodo; nodo = nodo.siguiente) console.log(nodo.valor);
