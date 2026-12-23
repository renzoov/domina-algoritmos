// @mostrar
class Nodo {
  constructor(valor, izq = null, der = null) {
    this.valor = valor;
    this.izq = izq;
    this.der = der;
  }
}

function borrar(n, x) {
  if (n === null) return null; // no estaba
  if (x < n.valor) n.izq = borrar(n.izq, x);
  else if (x > n.valor) n.der = borrar(n.der, x);
  else if (n.izq === null) return n.der; // cero hijos, o solo el derecho
  else if (n.der === null) return n.izq; // solo el izquierdo
  else { // dos: sube el menor de la derecha
    let menor = n.der;
    while (menor.izq !== null) menor = menor.izq;
    n.valor = menor.valor;
    n.der = borrar(n.der, menor.valor);
  }
  return n;
}

function enOrden(n) {
  return n ? [...enOrden(n.izq), n.valor, ...enOrden(n.der)] : [];
}
// @fin

let raiz = new Nodo(8, new Nodo(3, new Nodo(1), new Nodo(6, new Nodo(4), new Nodo(7))), new Nodo(10, null, new Nodo(14, new Nodo(13), null)));
raiz = borrar(raiz, 4);
console.log(enOrden(raiz).join(' '));
raiz = borrar(raiz, 10);
console.log(enOrden(raiz).join(' '));
raiz = borrar(raiz, 3);
console.log(enOrden(raiz).join(' '));
