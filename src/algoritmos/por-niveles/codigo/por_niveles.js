// @mostrar
class Nodo {
  constructor(valor, izq = null, der = null) {
    this.valor = valor;
    this.izq = izq;
    this.der = der;
  }
}

function porNiveles(raiz) {
  const sale = [], cola = [raiz];
  for (let i = 0; i < cola.length; i++) { // i es el frente de la cola
    const n = cola[i];
    if (n === null) continue;
    sale.push(n.valor);
    cola.push(n.izq, n.der);
  }
  return sale;
}
// @fin

const raiz = new Nodo(4, new Nodo(2, new Nodo(1), new Nodo(3)), new Nodo(6, new Nodo(5), new Nodo(7)));
console.log(porNiveles(raiz).join(' '));
