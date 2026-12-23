// @mostrar
class Nodo {
  valor: number;
  siguiente: Nodo | null;
  constructor(valor: number, siguiente: Nodo | null = null) {
    this.valor = valor;
    this.siguiente = siguiente;
  }
}

function insertarDespues(nodo: Nodo, valor: number): void {
  nodo.siguiente = new Nodo(valor, nodo.siguiente);
}

function borrar(inicio: Nodo | null, valor: number): Nodo | null {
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

let inicio: Nodo | null = new Nodo(7, new Nodo(3, new Nodo(9)));
insertarDespues(inicio.siguiente!, 5);
inicio = borrar(inicio, 7);
for (let nodo = inicio; nodo; nodo = nodo.siguiente) console.log(nodo.valor);

export {};
