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

function postorden(raiz: Nodo | null): number[] {
  const sale: number[] = [];
  function visita(n: Nodo | null): void {
    if (n === null) return;
    visita(n.izq);
    visita(n.der);
    sale.push(n.valor); // el nodo, al final
  }
  visita(raiz);
  return sale;
}

function suma(n: Nodo | null): number {
  if (n === null) return 0;
  return suma(n.izq) + suma(n.der) + n.valor;
}
// @fin

const raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
console.log(postorden(raiz).join(' '));
console.log(suma(raiz));

export {};
