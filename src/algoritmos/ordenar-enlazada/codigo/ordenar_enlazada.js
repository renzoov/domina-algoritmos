// @mostrar
function ordenar(cabeza) {
  if (!cabeza || !cabeza.sig) return cabeza;
  let lento = cabeza, rapido = cabeza.sig;
  while (rapido && rapido.sig) {
    lento = lento.sig;
    rapido = rapido.sig.sig;
  }
  const b = lento.sig;
  lento.sig = null; // se corta en dos
  return mezclar(ordenar(cabeza), ordenar(b));
}

function mezclar(a, b) {
  const centinela = { valor: 0, sig: null };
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

let lista = null;
for (const x of [2, 3, 1, 4]) lista = { valor: x, sig: lista };
const sale = [];
for (let n = ordenar(lista); n; n = n.sig) sale.push(n.valor);
console.log(sale.join(' '));
