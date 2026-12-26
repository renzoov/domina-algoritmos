// @mostrar
class Nodo {
  constructor(valor, sig = null) {
    this.valor = valor;
    this.sig = sig;
  }
}

function porTramos(inicio, k) {
  const centinela = new Nodo(0, inicio);
  let antes = centinela;
  while (true) {
    let fin = antes;
    for (let i = 0; i < k; i++) { // ¿quedan k nodos?
      fin = fin.sig;
      if (!fin) return centinela.sig; // no: el resto se queda igual
    }
    const primero = antes.sig;
    let previo = fin.sig, nodo = primero;
    for (let i = 0; i < k; i++) [nodo.sig, previo, nodo] = [previo, nodo, nodo.sig]; // el primero acabará señalando al resto
    antes.sig = previo; // se engancha el tramo girado
    antes = primero; // que ahora es el último
  }
}
// @fin

let lista = null;
for (let x = 8; x > 0; x--) lista = new Nodo(x, lista);
const sale = [];
for (let n = porTramos(lista, 3); n; n = n.sig) sale.push(n.valor);
console.log(sale.join(' '));
