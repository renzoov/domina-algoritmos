// @mostrar
class Nodo {
  valor: number;
  sig: Nodo | null;
  constructor(valor: number, sig: Nodo | null = null) {
    this.valor = valor;
    this.sig = sig;
  }
}

function porTramos(inicio: Nodo | null, k: number): Nodo | null {
  const centinela = new Nodo(0, inicio);
  let antes = centinela;
  while (true) {
    let fin = antes;
    for (let i = 0; i < k; i++) { // ¿quedan k nodos?
      if (!fin.sig) return centinela.sig; // no: el resto se queda igual
      fin = fin.sig;
    }
    const primero = antes.sig!;
    let previo = fin.sig, nodo = primero;
    for (let i = 0; i < k; i++) { // el primero acabará señalando al resto
      const proximo = nodo.sig!;
      nodo.sig = previo;
      previo = nodo;
      nodo = proximo;
    }
    antes.sig = previo; // se engancha el tramo girado
    antes = primero; // que ahora es el último
  }
}
// @fin

let lista: Nodo | null = null;
for (let x = 8; x > 0; x--) lista = new Nodo(x, lista);
const sale: number[] = [];
for (let n = porTramos(lista, 3); n; n = n.sig) sale.push(n.valor);
console.log(sale.join(' '));

export {};
