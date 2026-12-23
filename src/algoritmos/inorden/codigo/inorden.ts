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

function inorden(raiz: Nodo | null): number[] {
  const sale: number[] = [];
  function visita(n: Nodo | null): void {
    if (n === null) return;
    visita(n.izq);
    sale.push(n.valor); // el nodo, en medio
    visita(n.der);
  }
  visita(raiz);
  return sale;
}

function conPila(raiz: Nodo | null): number[] {
  const sale: number[] = [], pila: Nodo[] = [];
  let n = raiz;
  while (n || pila.length > 0) {
    while (n) { // baja por la izquierda
      pila.push(n);
      n = n.izq;
    }
    const x = pila.pop()!;
    sale.push(x.valor);
    n = x.der; // y ahora, su derecha
  }
  return sale;
}
// @fin

const raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
console.log(inorden(raiz).join(' '));
console.log(conPila(raiz).join(' '));

export {};
