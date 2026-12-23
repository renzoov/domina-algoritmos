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

function preorden(raiz: Nodo | null): number[] {
  const sale: number[] = [];
  function visita(n: Nodo | null): void {
    if (n === null) return;
    sale.push(n.valor); // primero el nodo
    visita(n.izq);
    visita(n.der);
  }
  visita(raiz);
  return sale;
}

function conPila(raiz: Nodo | null): number[] {
  const sale: number[] = [], pila = [raiz];
  while (pila.length > 0) {
    const n = pila.pop();
    if (!n) continue;
    sale.push(n.valor);
    pila.push(n.der); // la derecha entra antes...
    pila.push(n.izq); // ...para que la izquierda salga antes
  }
  return sale;
}
// @fin

const raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
console.log(preorden(raiz).join(' '));
console.log(conPila(raiz).join(' '));

export {};
