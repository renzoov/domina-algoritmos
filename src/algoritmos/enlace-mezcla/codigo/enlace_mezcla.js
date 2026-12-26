// @mostrar
class Nodo {
  constructor(valor, sig = null) {
    this.valor = valor;
    this.sig = sig;
  }
}

function mezclar(a, b) {
  const centinela = new Nodo(0);
  let ultimo = centinela;
  while (a && b) {
    if (b.valor < a.valor) [a, b] = [b, a]; // el menor de los dos, siempre en a
    ultimo.sig = a; // se engancha
    ultimo = a;
    a = a.sig;
  }
  ultimo.sig = a ?? b; // lo que quede, entero
  return centinela.sig;
}
// @fin

const sale = [];
for (let n = mezclar(new Nodo(1, new Nodo(4, new Nodo(6))), new Nodo(2, new Nodo(3, new Nodo(7)))); n; n = n.sig) sale.push(n.valor);
console.log(sale.join(' '));
