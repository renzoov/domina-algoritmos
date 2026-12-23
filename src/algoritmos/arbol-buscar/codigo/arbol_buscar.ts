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

function esta(n: Nodo | null, x: number): boolean {
  while (n !== null) {
    if (x === n.valor) return true;
    n = x < n.valor ? n.izq : n.der;
  }
  return false; // se acabó el camino
}

function estaRecursivo(n: Nodo | null, x: number): boolean {
  if (n === null) return false;
  if (x === n.valor) return true;
  return estaRecursivo(x < n.valor ? n.izq : n.der, x);
}
// @fin

const raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));
console.log(esta(raiz, 7) ? 'si' : 'no');
console.log(esta(raiz, 5) ? 'si' : 'no');
console.log(estaRecursivo(raiz, 7) ? 'si' : 'no');
console.log(estaRecursivo(raiz, 5) ? 'si' : 'no');

export {};
