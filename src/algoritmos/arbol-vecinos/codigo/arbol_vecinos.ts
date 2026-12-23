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

function minimo(n: Nodo): number {
  while (n.izq !== null) n = n.izq;
  return n.valor;
}

function sucesor(n: Nodo | null, x: number): number {
  let mejor = -1; // -1: no hay ninguno mayor
  while (n !== null) {
    if (n.valor > x) {
      mejor = n.valor; // sirve; ¿habrá uno más cercano?
      n = n.izq;
    } else n = n.der;
  }
  return mejor;
}

function predecesor(n: Nodo | null, x: number): number {
  let mejor = -1;
  while (n !== null) {
    if (n.valor < x) {
      mejor = n.valor;
      n = n.der;
    } else n = n.izq;
  }
  return mejor;
}
// @fin

const raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));
console.log(minimo(raiz));
console.log(sucesor(raiz, 8));
console.log(predecesor(raiz, 8));

export {};
