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

function soloHijos(n: Nodo | null): boolean { // ¡mal!: solo mira a los hijos
  if (n === null) return true;
  if (n.izq && n.izq.valor >= n.valor) return false;
  if (n.der && n.der.valor <= n.valor) return false;
  return soloHijos(n.izq) && soloHijos(n.der);
}

function valido(n: Nodo | null, menor = -Infinity, mayor = Infinity): boolean {
  if (n === null) return true;
  if (n.valor <= menor || n.valor >= mayor) return false;
  return valido(n.izq, menor, n.valor) && valido(n.der, n.valor, mayor);
}
// @fin

const raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(9)), new Nodo(10, null, new Nodo(14)));
console.log(soloHijos(raiz) ? 'si' : 'no');
console.log(valido(raiz) ? 'si' : 'no');

export {};
