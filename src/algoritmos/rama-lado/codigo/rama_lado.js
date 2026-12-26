// @mostrar
class Nodo {
  constructor(valor, izq = null, der = null) {
    this.valor = valor;
    this.izq = izq;
    this.der = der;
  }
}

function desdeLaDerecha(raiz) {
  let nivel = raiz ? [raiz] : [];
  const sale = [];
  while (nivel.length) {
    sale.push(nivel.at(-1).valor); // el último del nivel tapa a los demás
    nivel = nivel.flatMap((n) => [n.izq, n.der]).filter(Boolean);
  }
  return sale;
}
// @fin

console.log(desdeLaDerecha(new Nodo(1, new Nodo(2, null, new Nodo(5, new Nodo(6))), new Nodo(3))).join(' '));
