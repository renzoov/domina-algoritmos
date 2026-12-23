// @mostrar
class Nodo {
  valor: number;
  izq: Nodo | null;
  der: Nodo | null;
  constructor(valor: number, izq: Nodo | null = null, der: Nodo | null = null) {
    this.valor = valor;
    this.izq = izq;
    this.der = der;
  }
}

function cuenta(n: Nodo | null): number {
  return n === null ? 0 : 1 + cuenta(n.izq) + cuenta(n.der);
}

function altura(n: Nodo | null): number {
  // El árbol vacío vale -1 para que una hoja valga 0
  return n === null ? -1 : 1 + Math.max(altura(n.izq), altura(n.der));
}
// @fin

const raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), null)), new Nodo(10, null, new Nodo(14)));
console.log(cuenta(raiz));
console.log(altura(raiz));

export {};
