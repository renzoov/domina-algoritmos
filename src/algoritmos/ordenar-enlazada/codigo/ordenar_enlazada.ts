// @mostrar
type Nodo = { valor: number; sig: Nodo | null };

function ordenar(cabeza: Nodo | null): Nodo | null {
  if (!cabeza || !cabeza.sig) return cabeza;
  let lento: Nodo = cabeza, rapido: Nodo | null = cabeza.sig;
  while (rapido && rapido.sig) {
    lento = lento.sig!;
    rapido = rapido.sig.sig;
  }
  const b = lento.sig;
  lento.sig = null; // se corta en dos
  return mezclar(ordenar(cabeza), ordenar(b));
}

function mezclar(a: Nodo | null, b: Nodo | null): Nodo | null {
  const centinela: Nodo = { valor: 0, sig: null };
  let fin = centinela;
  while (a && b) {
    if (a.valor <= b.valor) { fin.sig = a; a = a.sig; }
    else { fin.sig = b; b = b.sig; }
    fin = fin.sig;
  }
  fin.sig = a ?? b; // el resto se engancha entero
  return centinela.sig;
}
// @fin

let lista: Nodo | null = null;
for (const x of [2, 3, 1, 4]) lista = { valor: x, sig: lista };
const sale: number[] = [];
for (let n = ordenar(lista); n; n = n.sig) sale.push(n.valor);
console.log(sale.join(' '));

export {};
